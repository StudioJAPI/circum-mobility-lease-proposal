import { chromium } from 'playwright-core'
import { mkdirSync } from 'node:fs'
const url = process.argv[2] || 'http://localhost:4173/'
const out = 'qa-output'
mkdirSync(out, { recursive: true })
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', args: ['--no-sandbox'] })
const results = {}
for (const [name, vp] of Object.entries({ desktop: { width: 1440, height: 900 }, laptop: { width: 1280, height: 800 }, tablet: { width: 820, height: 1180 }, mobile: { width: 390, height: 844 } })) {
  const ctx = await browser.newContext({ viewport: vp, reducedMotion: 'reduce', deviceScaleFactor: 1 })
  const page = await ctx.newPage()
  const errors = []
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.text()) })
  page.on('pageerror', (e) => errors.push('PAGEERROR ' + e.message))
  await page.goto(url, { waitUntil: 'networkidle' })
  await page.waitForTimeout(800)
  const overflow = await page.evaluate(() => {
    const w = document.documentElement.clientWidth
    const offenders = [...document.querySelectorAll('body *')].filter(el => { const r = el.getBoundingClientRect(); return r.right > w + 1 && getComputedStyle(el).position !== 'fixed' }).slice(0,8).map(el => el.tagName + '.' + (el.className?.toString?.() || '').slice(0,60))
    return { scrollW: document.documentElement.scrollWidth, w, offenders }
  })
  const broken = await page.evaluate(() => [...document.images].filter(i => i.complete && i.naturalWidth === 0).map(i => i.src))
  const h = await page.evaluate(() => document.documentElement.scrollHeight)
  results[name] = { errors, overflow, broken, height: h }
  if (process.argv.includes('--shots')) {
    const step = vp.height
    let i = 0
    for (let y = 0; y < h && i < 60; y += step, i++) {
      await page.evaluate((y) => window.scrollTo(0, y), y)
      await page.waitForTimeout(150)
      await page.screenshot({ path: `${out}/${name}-${String(i).padStart(2,'0')}.jpg`, type: 'jpeg', quality: 60 })
      if (name !== 'desktop' && name !== 'mobile') break
    }
  }
  if (name === 'desktop') {
    const g = (id) => page.locator(`[data-testid="${id}"]`).innerText()
    results.values = { gm1: await g('growth-month1'), greg: await g('growth-regular'), gp: await g('growth-period'), am1: await g('accelerate-month1'), areg: await g('accelerate-regular'), ap: await g('accelerate-period'), cfg: [await g('cfg-month1'), await g('cfg-regular'), await g('cfg-period')] }
    // interact: select accelerate + 8 videos + leadinfo
    await page.locator('#overzicht [role=radio]', { hasText: 'Accelerate' }).first().click()
    await page.locator('#overzicht label', { hasText: 'Acht professionele' }).click()
    await page.locator('#overzicht label', { hasText: 'Leadinfo' }).click()
    results.valuesAfter = [await g('cfg-month1'), await g('cfg-regular'), await g('cfg-period')]
    await page.locator('#overzicht label', { hasText: 'Vier professionele' }).click()
    results.valuesVideo4 = [await g('cfg-month1'), await g('cfg-regular'), await g('cfg-period')]
    results.mailto = (await page.locator('#contact a[href^="mailto:"]').first().getAttribute('href')).slice(0, 400)
    // anchors
    results.badAnchors = await page.evaluate(() => [...document.querySelectorAll('a[href^="#"]')].map(a => a.getAttribute('href')).filter(h => h.length > 1 && !document.querySelector(h)))
    await page.emulateMedia({ media: 'print' })
    await page.pdf({ path: `${out}/voorstel.pdf`, format: 'A4', printBackground: true, margin: { top: '14mm', bottom: '14mm', left: '12mm', right: '12mm' } })
  }
  await ctx.close()
}
console.log(JSON.stringify(results, null, 1))
await browser.close()

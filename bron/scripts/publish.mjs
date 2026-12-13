// Bouwt de site en zet de gebouwde bestanden in de root van de repository,
// zodat GitHub Pages (branch main, map /) de werkende website toont.
import { execSync } from 'node:child_process'
import { cpSync, existsSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const bron = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const root = resolve(bron, '..')
execSync('npm run build', { cwd: bron, stdio: 'inherit' })
for (const name of ['index.html', 'assets', 'brand', 'img', 'robots.txt', '_headers', '.nojekyll']) {
  const p = join(root, name)
  if (existsSync(p)) rmSync(p, { recursive: true, force: true })
}
for (const name of readdirSync(join(bron, 'dist'))) {
  if (name === '_headers') continue
  cpSync(join(bron, 'dist', name), join(root, name), { recursive: true })
}
writeFileSync(join(root, '.nojekyll'), '')
console.log('Gepubliceerd naar de root van de repository. Commit en push om live te zetten.')

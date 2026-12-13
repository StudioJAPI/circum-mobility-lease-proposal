import { MotionConfig } from 'framer-motion'
import { Nav } from './components/Nav'
import { ProposalProvider } from './state'
import { Goals, Hero, Vision } from './sections/Intro'
import { Audience, Opportunities } from './sections/Audience'
import { Strategy } from './sections/Strategy'
import { Channels, Creative, Videos } from './sections/Campaigns'
import { Budgets, Clicks, Scenarios, Visibility } from './sections/Forecast'
import { Calculator } from './sections/Calculator'
import { ConversionFunnel, Kpis, Qualification, Tracking } from './sections/Tracking'
import { Dashboard, Reporting } from './sections/Dashboard'
import { Plan } from './sections/Plan'
import { Comparison, Configurator, Fees } from './sections/Investment'
import { Cta, Extras, Privacy, Roles, WhyJapi } from './sections/Closing'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ProposalProvider>
        <a href="#visie" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:px-4 focus:py-2">
          Naar de inhoud
        </a>
        <Nav />
        <main>
          <Hero />
          <Vision />
          <Goals />
          <Opportunities />
          <Audience />
          <Strategy />
          <Channels />
          <Creative />
          <Videos />
          <Budgets />
          <Visibility />
          <Clicks />
          <Scenarios />
          <Calculator />
          <Tracking />
          <ConversionFunnel />
          <Qualification />
          <Kpis />
          <Dashboard />
          <Reporting />
          <Plan />
          <Fees />
          <Comparison />
          <Configurator />
          <Extras />
          <Roles />
          <Privacy />
          <WhyJapi />
          <Cta />
        </main>
      </ProposalProvider>
    </MotionConfig>
  )
}

import { MotionConfig } from 'framer-motion'
import { Nav } from './components/Nav'
import { ProposalProvider } from './state'
import { Audience, Goal, Hero, Opportunities } from './sections/Intro'
import { Campaign, Channels, Roadmap } from './sections/Plan'
import { Quality, Reporting, Tracking } from './sections/Measure'
import { Calculator, Forecast } from './sections/Results'
import { Investment } from './sections/Investment'
import { BlogPackages, Comparison, Cta, Team } from './sections/Closing'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ProposalProvider>
        <Nav />
        <main>
          <Hero />
          <Goal />
          <Opportunities />
          <Audience />
          <Campaign />
          <Channels />
          <Roadmap />
          <Tracking />
          <Quality />
          <Reporting />
          <Forecast />
          <Calculator />
          <Investment />
          <Comparison />
          <BlogPackages />
          <Team />
          <Cta />
        </main>
      </ProposalProvider>
    </MotionConfig>
  )
}

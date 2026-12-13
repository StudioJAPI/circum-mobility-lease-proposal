import { MotionConfig } from 'framer-motion'
import { Nav } from './components/Nav'
import { ProposalProvider } from './state'
import { Audience, Goal, Hero } from './sections/Intro'
import { Plan } from './sections/Plan'
import { Measure } from './sections/Measure'
import { Results } from './sections/Results'
import { Investment } from './sections/Investment'
import { Cta, Japieo, Team } from './sections/Closing'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ProposalProvider>
        <Nav />
        <main>
          <Hero />
          <Goal />
          <Audience />
          <Plan />
          <Measure />
          <Results />
          <Investment />
          <Japieo />
          <Team />
          <Cta />
        </main>
      </ProposalProvider>
    </MotionConfig>
  )
}

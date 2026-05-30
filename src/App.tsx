import { Header } from './components/Header'
import { ChainSwitchBanner } from './components/ChainSwitchBanner'
import { ChainSwitchModal } from './components/ChainSwitchModal'
import { useForceTargetChain } from './providers/ChainForceProvider'
import { Hero } from './components/Hero'
import { Subscription } from './components/Subscription'
import { SpaceXEquityIntro } from './components/SpaceXEquityIntro'
import { EquityAllocation } from './components/EquityAllocation'
import { BybitIntro } from './components/BybitIntro'
import { Contact, Footer } from './components/Contact'

function App() {
  const { wrongChain } = useForceTargetChain()

  return (
    <div className="min-h-screen">
      <Header />
      <ChainSwitchBanner />
      <ChainSwitchModal />
      {wrongChain && <div className="h-11" aria-hidden="true" />}
      <main>
        <Hero />
        <div className="mx-auto h-px max-w-7xl bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <Subscription />
        <div className="mx-auto h-px max-w-7xl bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <SpaceXEquityIntro />
        <div className="mx-auto h-px max-w-7xl bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <EquityAllocation />
        <div className="mx-auto h-px max-w-7xl bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <BybitIntro />
        <div className="mx-auto h-px max-w-7xl bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App

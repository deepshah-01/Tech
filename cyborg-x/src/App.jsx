import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import UpgradeSection from "./components/UpgradeSection"
import BodyScanner from "./components/BodyScanner"
import Metrics from "./components/Metrics"
import EvolutionTimeline from "./components/EvolutionTimeline"
import FinalCTA from "./components/FinalCTA"
import SmoothScroll from "./components/SmoothScroll"
import CursorGlow from "./components/CursorGlow"
import Particles from "./components/Particles"

export default function App() {
  return (
    <>
      <SmoothScroll />
      <CursorGlow />
      <Particles />

      <div className="cyber-bg"></div>
      <div className="grid-overlay"></div>

      <Navbar />
      <Hero />
      <UpgradeSection />
      <BodyScanner />
      <Metrics />
      <EvolutionTimeline />
      <FinalCTA />
    </>
  )
}
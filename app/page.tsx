import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { DailyZenSection } from "@/components/daily-zen-section"
import { InkCircleSection } from "@/components/ink-circle-section"
import { DigitalShodoSection } from "@/components/digital-shodo-section"
import { CultureBridgeSection } from "@/components/culture-bridge-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <DailyZenSection />
        <InkCircleSection />
        <DigitalShodoSection />
        <CultureBridgeSection />
      </main>
      <Footer />
    </>
  )
}

import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { Articles } from "@/components/articles"
import { FeaturedWork } from "@/components/featured-work"
import { CallToAction } from "@/components/call-to-action"
import { Testimonials } from "@/components/testimonials"
import { CyberTip } from "@/components/cyber-tip"
import { Footer } from "@/components/footer"
import { VideoSection } from "@/components/video-section"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Features />
        <VideoSection />
        <Articles />
        <CyberTip />
        <FeaturedWork />
        <CallToAction />
        <Testimonials />
      </main>
      <Footer />
    </div>
  )
}

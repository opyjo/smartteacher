import { Button } from "@/components/ui/button"
import { GraduationCap, ArrowRight } from "lucide-react"

export function CallToAction() {
  return (
    <section className="bg-gradient-to-br from-primary to-primary/80 py-20 text-primary-foreground md:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-4 py-2">
            <GraduationCap className="h-5 w-5" />
            <span className="text-sm font-medium">Join Our Teaching Team</span>
          </div>
          <h2 className="mb-6 text-balance text-4xl font-bold md:text-5xl lg:text-6xl">Become A Tutor</h2>
          <p className="mb-8 text-balance text-xl text-primary-foreground/90 md:text-2xl">
            Share your passion for teaching and help inspire the next generation of learners. Join our community of
            dedicated educators making a difference.
          </p>
          <Button size="lg" variant="secondary" className="gap-2 text-base">
            Apply Here
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  )
}

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Image from "next/image"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/5 py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-8">
            <div className="inline-flex">
              <span className="rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                Learning Made Simple
              </span>
            </div>
            <h1 className="text-balance text-5xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl">
              Smart Teacher Platform
            </h1>
            <p className="text-pretty text-xl text-muted-foreground md:text-2xl">
              Learning Made Simple For Kids & Adults. Explore cyber safety, creativity, and fun learning experiences.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="gap-2 text-base">
                For Kids
                <ArrowRight className="h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="gap-2 text-base bg-transparent">
                For Adults
                <ArrowRight className="h-5 w-5" />
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span>Learning Made Fun</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span>Cyber Safety</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span>Creativity</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -left-8 top-8 z-10 md:-left-12 md:top-12">
              <div className="relative h-32 w-32 animate-bounce-slow rounded-full bg-accent/20 p-2 shadow-xl backdrop-blur-sm md:h-40 md:w-40">
                <div className="relative h-full w-full overflow-hidden rounded-full bg-white">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/child-WMzdrG3oXoOEdxlEpaeggNEyIT6j4Q.png"
                    alt="Excited child celebrating learning success"
                    fill
                    className="object-cover object-center scale-110"
                  />
                </div>
              </div>
            </div>

            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-secondary shadow-2xl">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/9b27d9b1-6626-4d05-a4de-51475e6b171a_20250919_020421_0000-kbvaCiq2yDCXcYqkwHlMr9VZTQLStP.png"
                alt="Professional educator with laptop - Smart Teacher Platform"
                fill
                className="object-cover object-center"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, Video, ArrowRight } from "lucide-react"
import Image from "next/image"

export function FeaturedWork() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl lg:text-5xl">Featured Work</h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground">
            From groundbreaking content to innovative designs, see how we&apos;ve helped learners achieve their goals
          </p>
        </div>
        <div className="grid gap-8 lg:grid-cols-2">
          <Card className="group overflow-hidden transition-all hover:shadow-xl">
            <div className="relative aspect-video overflow-hidden">
              <Image
                src="/cybersecurity-flashcards-educational-materials.jpg"
                alt="100 Cybersecurity Terms Flashcards"
                fill
                className="object-cover transition-transform group-hover:scale-105"
              />
            </div>
            <CardHeader>
              <div className="mb-2 flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-primary">Educational Resource</span>
              </div>
              <CardTitle className="text-2xl">Explore 100 Cybersecurity Terms Simplified</CardTitle>
              <CardDescription className="text-base">
                Our flashcards break down key cybersecurity concepts into easy-to-understand explanations for both
                enthusiasts and professionals. Organized into four sections, they make learning faster, clearer, and
                more engaging.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="gap-2">
                Learn More
                <ArrowRight className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>

          <Card className="group overflow-hidden transition-all hover:shadow-xl">
            <div className="relative aspect-video overflow-hidden">
              <Image
                src="/children-reading-storybook-lily-new-room.jpg"
                alt="Read With Me: Lily's New Room"
                fill
                className="object-cover transition-transform group-hover:scale-105"
              />
            </div>
            <CardHeader>
              <div className="mb-2 flex items-center gap-2">
                <Video className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-primary">Story Time</span>
              </div>
              <CardTitle className="text-2xl">Read With Me: Lily&apos;s New Room</CardTitle>
              <CardDescription className="text-base">
                A fun story that teaches kids gratitude, joy, and the magic word THANK YOU! Perfect for toddlers,
                preschoolers & early learners. Kids will also learn words like Cup, Teddy, Fan, and more while having
                fun!
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="gap-2">
                Watch Now
                <ArrowRight className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

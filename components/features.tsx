import { BookOpen, Shield, Video, Layers } from "lucide-react"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const features = [
  {
    icon: BookOpen,
    title: "Blogs",
    description: "Articles, Stories & Latest News",
  },
  {
    icon: Shield,
    title: "Cyber Safety",
    description: "Awareness for Kids & Adults",
  },
  {
    icon: Layers,
    title: "Online Classes",
    description: "Coding, Canva, Creativity & Cybersecurity",
  },
  {
    icon: Video,
    title: "Youtube Channel",
    description: "Watch Smart Teacher in Action",
  },
]

export function Features() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl lg:text-5xl">Everything You Need to Learn</h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground">
            Comprehensive resources for students, parents, and educators to thrive in the digital age
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <Card key={index} className="group transition-all hover:shadow-lg">
              <CardHeader>
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary">
                  <feature.icon className="h-7 w-7 text-primary transition-colors group-hover:text-primary-foreground" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
                <CardDescription className="text-base">{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Calendar } from "lucide-react"
import Image from "next/image"

const articles = [
  {
    title: "Amazon Says Goodbye to 14,000 Corporate Jobs, but There's More to the Story",
    excerpt: "Understanding the impact of tech layoffs and what it means for the future of work.",
    date: "January 2025",
    image: "/corporate-office-technology-layoffs.jpg",
  },
  {
    title: "9 Cybersecurity Trends in 2025",
    excerpt: "2025 has been quite the year for cybersecurity. Learn about the latest trends keeping us safe online.",
    date: "January 2025",
    image: "/cybersecurity-digital-security-shield.jpg",
  },
  {
    title: "When the Internet Crashes: What the AWS Outage Taught Us",
    excerpt: "What happens when the internet experiences a zero-day attack? Learn from the AWS outage.",
    date: "December 2024",
    image: "/internet-network-outage-technology.jpg",
  },
  {
    title: "Cybersecurity Hygiene",
    excerpt: "Essential practices to keep your digital life clean and secure.",
    date: "December 2024",
    image: "/cybersecurity-best-practices-hygiene.jpg",
  },
  {
    title: "The Power Of The Magic Words",
    excerpt: "How simple words like PLEASE, SORRY, THANK YOU transform our interactions.",
    date: "November 2024",
    image: "/children-learning-manners-magic-words.jpg",
  },
  {
    title: "Comparison is a Thief of Joy!",
    excerpt: "Discovering contentment in a world of constant comparison.",
    date: "November 2024",
    image: "/happiness-self-improvement-mindfulness.jpg",
  },
]

export function Articles() {
  return (
    <section className="bg-secondary/30 py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl lg:text-5xl">Latest Articles</h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground">
            Stay informed with our latest insights, stories, and educational content
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, index) => (
            <Card key={index} className="group overflow-hidden transition-all hover:shadow-xl">
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={article.image || "/placeholder.svg"}
                  alt={article.title}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                />
              </div>
              <CardHeader>
                <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>{article.date}</span>
                </div>
                <CardTitle className="text-xl leading-tight">{article.title}</CardTitle>
                <CardDescription className="text-base">{article.excerpt}</CardDescription>
              </CardHeader>
              <CardFooter>
                <Button variant="ghost" className="gap-2">
                  Read More
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button size="lg" variant="outline">
            View All Articles
          </Button>
        </div>
      </div>
    </section>
  )
}

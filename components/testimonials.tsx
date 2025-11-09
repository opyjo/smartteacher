import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"

const testimonials = [
  {
    quote:
      "Smart teacher maintains excellent communication with parents and demonstrates exceptional patience with the children. In a group class setting, she ensures that each child receives the individual attention they need to succeed.",
    author: "MRS YETUNDE",
  },
  {
    quote:
      "Thank you for your commitment to the children. I truly appreciate your efforts. Throughout the training, I could see your devotion and natural love for kids. May the good Lord reward you in multiple folds",
    author: "MRS ODUKOYA",
  },
  {
    quote:
      "Because of Smart Teacher, my daughter is now a true Cyber Hero. She won't stop correcting me and teaching me about internet safety. I can see the dedication Smart Teacher puts into her teaching, it shows she truly loves what she does.",
    author: "MRS LAWAL",
  },
]

export function Testimonials() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl lg:text-5xl">What Parents Say</h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground">
            Hear from parents and students who have experienced the Smart Teacher difference
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="transition-all hover:shadow-lg">
              <CardContent className="p-6">
                <Quote className="mb-4 h-10 w-10 text-primary/20" />
                <p className="mb-6 text-pretty leading-relaxed">{testimonial.quote}</p>
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <span className="text-sm font-semibold text-primary">{testimonial.author.split(" ")[1][0]}</span>
                  </div>
                  <div>
                    <p className="font-semibold">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">Parent</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

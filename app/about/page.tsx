import Link from "next/link"
import { Shield, Sparkles, Lightbulb, Users } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-600 via-teal-500 to-cyan-500 py-20 md:py-32">
        <div className="absolute inset-0 bg-[url('/abstract-educational-pattern.jpg')] opacity-10" />
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 font-bold text-5xl text-white md:text-6xl lg:text-7xl text-balance">About Us</h1>
            <p className="font-medium text-lg text-white/95 md:text-xl leading-relaxed">
              A platform for learning, cyber safety, and the first step into cybersecurity.
            </p>
          </div>
        </div>
      </section>

      {/* Main Story Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
            <div className="order-2 lg:order-1">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Smart-Teacher-666x1024-6FmVT5LBBeZwdTMcBpcDja2kDrQYTe.png"
                alt="Founder of Smart Teacher Platform"
                className="h-auto w-full rounded-2xl shadow-2xl"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="mb-6 font-bold text-4xl text-slate-900 md:text-5xl text-balance">
                The Heart Behind Smart Teacher
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p className="text-lg">
                  Smart Teacher Platform began with a simple dream: to make learning fun, engaging, and meaningful for
                  children everywhere. What started as a small idea has grown into a welcoming space where kids explore,
                  create, and discover the joy of learning.
                </p>
                <p className="text-lg">
                  Today, Smart Teacher is more than just a learning space, it is a platform. A place where children join
                  online classes filled with songs, stories, and creative activities, while also learning how to stay
                  safe in the digital world.
                </p>
                <p className="text-lg">
                  We believe education goes beyond lessons—it's about building{" "}
                  <span className="font-semibold text-teal-600">confidence, curiosity, and creativity</span>, while also
                  giving families the tools to grow in a connected, online world. That is why we not only teach kids,
                  but also support{" "}
                  <span className="font-semibold text-teal-600">cybersecurity starters and enthusiasts</span> taking
                  their very first steps into the field.
                </p>
                <p className="text-lg">
                  Every step of our journey has been fueled by passion, love for teaching, and the belief that every
                  learner—whether a child discovering their first words or a student exploring cybersecurity—deserves
                  the chance to shine. This is more than just our story, it is the beginning of many bright futures.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-12 text-center font-bold text-4xl text-slate-900 md:text-5xl">Our Core Values</h2>
            <div className="grid gap-8 md:grid-cols-3">
              <div className="group rounded-2xl bg-white p-8 shadow-lg transition-all hover:shadow-xl hover:-translate-y-1">
                <div className="mb-6 inline-flex rounded-xl bg-teal-100 p-4 text-teal-600">
                  <Shield className="h-10 w-10" />
                </div>
                <h3 className="mb-4 font-bold text-2xl text-slate-900">Confidence</h3>
                <p className="text-slate-600 leading-relaxed">
                  We build self-esteem through positive learning experiences that empower every child to believe in
                  themselves.
                </p>
              </div>

              <div className="group rounded-2xl bg-white p-8 shadow-lg transition-all hover:shadow-xl hover:-translate-y-1">
                <div className="mb-6 inline-flex rounded-xl bg-orange-100 p-4 text-orange-600">
                  <Sparkles className="h-10 w-10" />
                </div>
                <h3 className="mb-4 font-bold text-2xl text-slate-900">Curiosity</h3>
                <p className="text-slate-600 leading-relaxed">
                  We encourage exploration and love for finding answers, nurturing natural wonder in young minds.
                </p>
              </div>

              <div className="group rounded-2xl bg-white p-8 shadow-lg transition-all hover:shadow-xl hover:-translate-y-1">
                <div className="mb-6 inline-flex rounded-xl bg-purple-100 p-4 text-purple-600">
                  <Lightbulb className="h-10 w-10" />
                </div>
                <h3 className="mb-4 font-bold text-2xl text-slate-900">Creativity</h3>
                <p className="text-slate-600 leading-relaxed">
                  We inspire imagination and creative problem-solving, helping children think outside the box.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 text-center">
              <h2 className="mb-4 font-bold text-4xl text-slate-900 md:text-5xl">The Team Behind</h2>
              <p className="mx-auto max-w-2xl text-lg text-slate-600 leading-relaxed">
                We are a passionate team of educators, storytellers, and digital creators on a mission to make learning
                fun, safe and creative for every child.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
              {/* Team Member 1 */}
              <div className="group overflow-hidden rounded-2xl bg-white shadow-lg transition-all hover:shadow-2xl">
                <div className="h-72 overflow-hidden bg-gradient-to-br from-teal-400 to-cyan-500">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/nenew-AAYZ59btFrXy760nHqyk1bk4vNT4HV.png"
                    alt="Oluwamayokun Adekoya"
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <div className="p-8">
                  <h3 className="mb-2 font-bold text-2xl text-slate-900">Oluwamayokun Adekoya</h3>
                  <p className="mb-4 text-teal-600">Founder/Cyber Safety Facilitator</p>
                  <div className="flex gap-4">
                    <Link
                      href="#"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-teal-100 hover:text-teal-600"
                    >
                      <span className="sr-only">Facebook</span>
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                    </Link>
                    <Link
                      href="#"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-teal-100 hover:text-teal-600"
                    >
                      <span className="sr-only">Twitter</span>
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                      </svg>
                    </Link>
                    <Link
                      href="#"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-teal-100 hover:text-teal-600"
                    >
                      <span className="sr-only">LinkedIn</span>
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Team Member 2 */}
              <div className="group overflow-hidden rounded-2xl bg-white shadow-lg transition-all hover:shadow-2xl">
                <div className="h-72 overflow-hidden bg-gradient-to-br from-orange-400 to-pink-500">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_20251004_040706_066-wsL8Raeh1mdRLJjJi98WcX5LPsbRP8.jpg"
                    alt="Chiamaka Adindu"
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <div className="p-8">
                  <h3 className="mb-2 font-bold text-2xl text-slate-900">Chiamaka Adindu</h3>
                  <p className="mb-4 text-orange-600">Brand Strategist</p>
                  <div className="flex gap-4">
                    <Link
                      href="#"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-orange-100 hover:text-orange-600"
                    >
                      <span className="sr-only">Facebook</span>
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                    </Link>
                    <Link
                      href="#"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-orange-100 hover:text-orange-600"
                    >
                      <span className="sr-only">Twitter</span>
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                      </svg>
                    </Link>
                    <Link
                      href="#"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-orange-100 hover:text-orange-600"
                    >
                      <span className="sr-only">LinkedIn</span>
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-teal-600 to-cyan-600 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <Users className="mx-auto mb-6 h-16 w-16 text-white" />
            <h2 className="mb-6 font-bold text-4xl text-white md:text-5xl text-balance">Join Our Team</h2>
            <p className="mb-8 text-lg text-white/95 leading-relaxed md:text-xl">
              Are you passionate about education and making a difference in children's lives? We're always looking for
              talented tutors and team members to join our mission.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="bg-white text-lg text-teal-600 hover:bg-slate-50">
                <Link href="/become-a-tutor">Become a Tutor</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-white bg-transparent text-lg text-white hover:bg-white/10"
              >
                <Link href="/become-a-tutor">Join the Team</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

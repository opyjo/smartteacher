import Link from "next/link"
import { Gamepad2, Music, Video, BookOpen, Sparkles, Star } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function KidsCornerPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 py-20 md:py-32">
        <div className="absolute inset-0">
          <Star className="absolute left-[10%] top-[20%] h-8 w-8 animate-pulse text-yellow-300" />
          <Star className="absolute right-[15%] top-[30%] h-6 w-6 animate-pulse text-white delay-75" />
          <Sparkles className="absolute left-[20%] bottom-[25%] h-10 w-10 animate-bounce text-yellow-200" />
          <Star className="absolute right-[25%] bottom-[15%] h-7 w-7 animate-pulse text-pink-200 delay-150" />
        </div>

        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <div className="grid items-center gap-8 lg:grid-cols-2">
              <div className="text-center lg:text-left">
                <h1 className="mb-6 font-bold text-5xl text-white md:text-6xl lg:text-7xl text-balance">
                  Welcome to Smart Teacher Kid Zone
                </h1>
                <div className="mb-8 inline-block rounded-2xl bg-pink-600 px-8 py-6 shadow-xl">
                  <p className="font-medium text-lg text-white leading-relaxed md:text-xl">
                    A colourful world of stories, songs, games, and videos made just for little learners. Every click
                    brings fun, learning and laughter. Let's explore together!
                  </p>
                </div>
                <Button asChild size="lg" className="bg-white text-xl text-purple-600 hover:bg-slate-50">
                  <Link href="#explore">Start Exploring!</Link>
                </Button>
              </div>

              <div className="relative">
                <div className="grid grid-cols-2 gap-4">
                  <img src="/happy-toddlers-playing-with-blocks.jpg" alt="Kids playing" className="rounded-2xl shadow-2xl" />
                  <img
                    src="/children-learning-alphabet-abc.jpg"
                    alt="Kids learning ABC"
                    className="mt-8 rounded-2xl shadow-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Section */}
      <section id="explore" className="bg-slate-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-16 text-center font-bold text-5xl text-slate-900 md:text-6xl italic">
              Let's Explore Together!
            </h2>

            <div className="grid gap-8 md:grid-cols-2">
              {/* Games Card */}
              <Link
                href="#games"
                className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-400 to-orange-500 p-8 shadow-xl transition-all hover:scale-105 hover:shadow-2xl md:p-12"
              >
                <div className="relative z-10">
                  <div className="mb-6 inline-flex rounded-2xl bg-white/20 p-4 backdrop-blur-sm">
                    <Gamepad2 className="h-12 w-12 text-white md:h-16 md:w-16" />
                  </div>
                  <h3 className="mb-4 font-bold text-4xl text-white md:text-5xl">GAMES</h3>
                  <p className="text-lg text-white/95 leading-relaxed">
                    Fun interactive games that make learning exciting and engaging for young minds.
                  </p>
                </div>
                <img
                  src="/cartoon-girl-playing-video-games-happy.jpg"
                  alt="Games illustration"
                  className="absolute bottom-0 right-0 h-56 w-56 transition-transform group-hover:scale-110"
                />
              </Link>

              {/* Songs Card */}
              <Link
                href="#songs"
                className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-500 to-purple-600 p-8 shadow-xl transition-all hover:scale-105 hover:shadow-2xl md:p-12"
              >
                <div className="relative z-10">
                  <div className="mb-6 inline-flex rounded-2xl bg-white/20 p-4 backdrop-blur-sm">
                    <Music className="h-12 w-12 text-white md:h-16 md:w-16" />
                  </div>
                  <h3 className="mb-4 font-bold text-4xl text-white md:text-5xl">SONGS</h3>
                  <p className="text-lg text-white/95 leading-relaxed">
                    Catchy educational songs that help children learn through music and rhythm.
                  </p>
                </div>
                <img
                  src="/cartoon-girl-singing-with-microphone-happy.jpg"
                  alt="Songs illustration"
                  className="absolute bottom-0 right-0 h-56 w-56 transition-transform group-hover:scale-110"
                />
              </Link>

              {/* Videos Card */}
              <Link
                href="#videos"
                className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-red-400 to-red-500 p-8 shadow-xl transition-all hover:scale-105 hover:shadow-2xl md:p-12"
              >
                <div className="relative z-10">
                  <div className="mb-6 inline-flex rounded-2xl bg-white/20 p-4 backdrop-blur-sm">
                    <Video className="h-12 w-12 text-white md:h-16 md:w-16" />
                  </div>
                  <h3 className="mb-4 font-bold text-4xl text-white md:text-5xl">VIDEOS</h3>
                  <p className="text-lg text-white/95 leading-relaxed">
                    Educational videos that bring stories and lessons to life in colorful ways.
                  </p>
                </div>
                <img
                  src="/cartoon-child-watching-tablet-video-smiling.jpg"
                  alt="Videos illustration"
                  className="absolute bottom-0 right-0 h-56 w-56 transition-transform group-hover:scale-110"
                />
              </Link>

              {/* Stories Card */}
              <Link
                href="#stories"
                className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-600 p-8 shadow-xl transition-all hover:scale-105 hover:shadow-2xl md:p-12"
              >
                <div className="relative z-10">
                  <div className="mb-6 inline-flex rounded-2xl bg-white/20 p-4 backdrop-blur-sm">
                    <BookOpen className="h-12 w-12 text-white md:h-16 md:w-16" />
                  </div>
                  <h3 className="mb-4 font-bold text-4xl text-white md:text-5xl">STORIES</h3>
                  <p className="text-lg text-white/95 leading-relaxed">
                    Enchanting stories that spark imagination and develop reading skills.
                  </p>
                </div>
                <img
                  src="/cartoon-girl-reading-book-with-stuffed-animals.jpg"
                  alt="Stories illustration"
                  className="absolute bottom-0 right-0 h-56 w-56 transition-transform group-hover:scale-110"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Fun Features Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 text-center">
              <h2 className="mb-4 font-bold text-4xl text-slate-900 md:text-5xl">What Makes Our Kid Zone Special?</h2>
              <p className="mx-auto max-w-2xl text-lg text-slate-600 leading-relaxed">
                Every activity is designed with love to make learning an adventure!
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              <div className="rounded-2xl bg-gradient-to-br from-yellow-100 to-orange-100 p-8 text-center">
                <div className="mx-auto mb-4 inline-flex h-20 w-20 items-center justify-center rounded-full bg-white text-4xl shadow-lg">
                  🎨
                </div>
                <h3 className="mb-3 font-bold text-xl text-slate-900">Colorful & Fun</h3>
                <p className="text-slate-600 leading-relaxed">
                  Bright, engaging designs that capture children's attention and imagination.
                </p>
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-blue-100 to-purple-100 p-8 text-center">
                <div className="mx-auto mb-4 inline-flex h-20 w-20 items-center justify-center rounded-full bg-white text-4xl shadow-lg">
                  🛡️
                </div>
                <h3 className="mb-3 font-bold text-xl text-slate-900">Safe Content</h3>
                <p className="text-slate-600 leading-relaxed">
                  Age-appropriate content carefully curated for young learners.
                </p>
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-green-100 to-teal-100 p-8 text-center">
                <div className="mx-auto mb-4 inline-flex h-20 w-20 items-center justify-center rounded-full bg-white text-4xl shadow-lg">
                  ⭐
                </div>
                <h3 className="mb-3 font-bold text-xl text-slate-900">Educational</h3>
                <p className="text-slate-600 leading-relaxed">
                  Learning disguised as fun, helping kids grow while they play.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <Sparkles className="mx-auto mb-6 h-16 w-16 animate-pulse text-yellow-300" />
            <h2 className="mb-6 font-bold text-4xl text-white md:text-5xl text-balance">Ready for an Adventure?</h2>
            <p className="mb-8 text-lg text-white/95 leading-relaxed md:text-xl">
              Join thousands of kids learning, playing, and growing every day!
            </p>
            <Button asChild size="lg" className="bg-white text-xl text-purple-600 hover:bg-slate-50">
              <Link href="#explore">Start Learning Now</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Menu,
  X,
  Search,
  ChevronDown,
  Home,
  Info,
  Baby,
  Shield,
  GraduationCap,
  Phone,
  LayoutDashboard,
  UserPlus,
  Award,
  BookOpen,
  ShieldCheck,
  UserCheck,
  Briefcase,
} from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isCyberSafetyOpen, setIsCyberSafetyOpen] = useState(false)
  const [isOnlineClassOpen, setIsOnlineClassOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-500 ${
        isScrolled
          ? "border-b border-border/50 bg-background/80 shadow-lg shadow-primary/5 backdrop-blur-xl"
          : "border-b border-transparent bg-background/60 backdrop-blur-md"
      }`}
    >
      <div className="container mx-auto px-4 lg:px-6">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="group flex items-center gap-3">
            <div className="relative flex h-14 w-14 items-center justify-center overflow-hidden transition-all duration-500 group-hover:scale-110">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-new-boQ2EEDiuJBflJqWuYKhrXsNnTRzQI.png"
                alt="Smart Teacher Platform"
                className="h-full w-full object-contain"
              />
              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </div>
            <div className="hidden flex-col lg:flex">
              <span className="text-lg font-bold leading-tight tracking-tight">Smart Teacher</span>
              <span className="text-sm font-medium text-muted-foreground">Platform</span>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            <Link
              href="/"
              className="group relative flex items-center gap-2 px-4 py-2 text-sm font-medium transition-colors hover:text-primary"
            >
              <Home className="h-4 w-4" />
              <span className="relative z-10">Home</span>
              <div className="absolute inset-0 rounded-lg bg-primary/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </Link>
            <Link
              href="/about"
              className="group relative flex items-center gap-2 px-4 py-2 text-sm font-medium transition-colors hover:text-primary"
            >
              <Info className="h-4 w-4" />
              <span className="relative z-10">About Us</span>
              <div className="absolute inset-0 rounded-lg bg-primary/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </Link>
            <Link
              href="/kids-corner"
              className="group relative flex items-center gap-2 px-4 py-2 text-sm font-medium transition-colors hover:text-primary"
            >
              <Baby className="h-4 w-4" />
              <span className="relative z-10">Kid's Corner</span>
              <div className="absolute inset-0 rounded-lg bg-primary/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setIsCyberSafetyOpen(true)}
              onMouseLeave={() => setIsCyberSafetyOpen(false)}
            >
              <button className="group flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all duration-300 hover:bg-primary/10 hover:text-primary">
                <Shield className="h-4 w-4" />
                <span>Cyber Safety</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ${isCyberSafetyOpen ? "rotate-180" : ""}`}
                />
              </button>
              {isCyberSafetyOpen && (
                <div className="absolute left-0 top-full pt-3">
                  <div className="w-64 overflow-hidden rounded-xl border border-border/50 bg-background/95 shadow-2xl shadow-primary/10 backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-300">
                    <div className="p-2">
                      <Link
                        href="/cybersafety-kids"
                        className="group flex items-center gap-3 rounded-lg px-4 py-3 transition-all duration-300 hover:bg-primary/10"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                          <Baby className="h-5 w-5" />
                        </div>
                        <span className="text-sm font-medium group-hover:text-primary">Cybersafety for Kids</span>
                      </Link>
                      <Link
                        href="/cybersafety-adults"
                        className="group flex items-center gap-3 rounded-lg px-4 py-3 transition-all duration-300 hover:bg-primary/10"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                          <ShieldCheck className="h-5 w-5" />
                        </div>
                        <span className="text-sm font-medium group-hover:text-primary">Cybersafety for Adults</span>
                      </Link>
                      <Link
                        href="/cybersecurity-portfolio"
                        className="group flex items-center gap-3 rounded-lg px-4 py-3 transition-all duration-300 hover:bg-primary/10"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                          <Briefcase className="h-5 w-5" />
                        </div>
                        <span className="text-sm font-medium group-hover:text-primary">Cybersecurity Portfolio</span>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div
              className="relative"
              onMouseEnter={() => setIsOnlineClassOpen(true)}
              onMouseLeave={() => setIsOnlineClassOpen(false)}
            >
              <button className="group flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all duration-300 hover:bg-primary/10 hover:text-primary">
                <GraduationCap className="h-4 w-4" />
                <span>Online Class</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ${isOnlineClassOpen ? "rotate-180" : ""}`}
                />
              </button>
              {isOnlineClassOpen && (
                <div className="absolute left-0 top-full pt-3">
                  <div className="w-64 overflow-hidden rounded-xl border border-border/50 bg-background/95 shadow-2xl shadow-primary/10 backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-300">
                    <div className="p-2">
                      <Link
                        href="/dashboard"
                        className="group flex items-center gap-3 rounded-lg px-4 py-3 transition-all duration-300 hover:bg-primary/10"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                          <LayoutDashboard className="h-5 w-5" />
                        </div>
                        <span className="text-sm font-medium group-hover:text-primary">Dashboard</span>
                      </Link>
                      <Link
                        href="/instructor-registration"
                        className="group flex items-center gap-3 rounded-lg px-4 py-3 transition-all duration-300 hover:bg-primary/10"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                          <UserCheck className="h-5 w-5" />
                        </div>
                        <span className="text-sm font-medium group-hover:text-primary">Instructor Registration</span>
                      </Link>
                      <Link
                        href="/student-registration"
                        className="group flex items-center gap-3 rounded-lg px-4 py-3 transition-all duration-300 hover:bg-primary/10"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                          <UserPlus className="h-5 w-5" />
                        </div>
                        <span className="text-sm font-medium group-hover:text-primary">Student Registration</span>
                      </Link>
                      <Link
                        href="/become-tutor"
                        className="group flex items-center gap-3 rounded-lg px-4 py-3 transition-all duration-300 hover:bg-primary/10"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                          <Award className="h-5 w-5" />
                        </div>
                        <span className="text-sm font-medium group-hover:text-primary">Become a Tutor</span>
                      </Link>
                      <Link
                        href="/courses"
                        className="group flex items-center gap-3 rounded-lg px-4 py-3 transition-all duration-300 hover:bg-primary/10"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                          <BookOpen className="h-5 w-5" />
                        </div>
                        <span className="text-sm font-medium group-hover:text-primary">Courses</span>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/contact"
              className="group relative flex items-center gap-2 px-4 py-2 text-sm font-medium transition-colors hover:text-primary"
            >
              <Phone className="h-4 w-4" />
              <span className="relative z-10">Contact Us</span>
              <div className="absolute inset-0 rounded-lg bg-primary/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="group hidden h-10 w-10 rounded-lg transition-all duration-300 hover:bg-primary/10 hover:text-primary md:flex"
            >
              <Search className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
              <span className="sr-only">Search</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="group h-10 w-10 rounded-lg transition-all duration-300 hover:bg-primary/10 hover:text-primary md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5 transition-transform duration-300 group-hover:rotate-90" />
              ) : (
                <Menu className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
              )}
              <span className="sr-only">Toggle menu</span>
            </Button>
          </div>
        </div>

        {isMenuOpen && (
          <nav className="overflow-hidden border-t border-border/50 py-6 md:hidden">
            <div className="flex flex-col gap-2">
              <Link
                href="/"
                className="group flex items-center gap-3 rounded-lg px-4 py-3 transition-all duration-300 hover:bg-primary/10 hover:pl-6 animate-in fade-in slide-in-from-left-4 duration-300"
                onClick={() => setIsMenuOpen(false)}
                style={{ animationDelay: "50ms" }}
              >
                <Home className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium group-hover:text-primary">Home</span>
              </Link>
              <Link
                href="/about"
                className="group flex items-center gap-3 rounded-lg px-4 py-3 transition-all duration-300 hover:bg-primary/10 hover:pl-6 animate-in fade-in slide-in-from-left-4 duration-300"
                onClick={() => setIsMenuOpen(false)}
                style={{ animationDelay: "100ms" }}
              >
                <Info className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium group-hover:text-primary">About Us</span>
              </Link>
              <Link
                href="/kids-corner"
                className="group flex items-center gap-3 rounded-lg px-4 py-3 transition-all duration-300 hover:bg-primary/10 hover:pl-6 animate-in fade-in slide-in-from-left-4 duration-300"
                onClick={() => setIsMenuOpen(false)}
                style={{ animationDelay: "150ms" }}
              >
                <Baby className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium group-hover:text-primary">Kid's Corner</span>
              </Link>

              <div className="animate-in fade-in slide-in-from-left-4 duration-300" style={{ animationDelay: "200ms" }}>
                <button
                  onClick={() => setIsCyberSafetyOpen(!isCyberSafetyOpen)}
                  className="group flex w-full items-center gap-3 rounded-lg px-4 py-3 transition-all duration-300 hover:bg-primary/10"
                >
                  <Shield className="h-4 w-4 text-primary" />
                  <span className="flex-1 text-left text-sm font-medium group-hover:text-primary">Cyber Safety</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-300 ${isCyberSafetyOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {isCyberSafetyOpen && (
                  <div className="ml-6 mt-2 flex flex-col gap-1 border-l-2 border-primary/20 pl-4 animate-in fade-in slide-in-from-top-2 duration-300">
                    <Link
                      href="/cybersafety-kids"
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-300 hover:bg-primary/10 hover:text-primary"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <Baby className="h-4 w-4" />
                      Cybersafety for Kids
                    </Link>
                    <Link
                      href="/cybersafety-adults"
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-300 hover:bg-primary/10 hover:text-primary"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <ShieldCheck className="h-4 w-4" />
                      Cybersafety for Adults
                    </Link>
                    <Link
                      href="/cybersecurity-portfolio"
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-300 hover:bg-primary/10 hover:text-primary"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <Briefcase className="h-4 w-4" />
                      Cybersecurity Portfolio
                    </Link>
                  </div>
                )}
              </div>

              <div className="animate-in fade-in slide-in-from-left-4 duration-300" style={{ animationDelay: "250ms" }}>
                <button
                  onClick={() => setIsOnlineClassOpen(!isOnlineClassOpen)}
                  className="group flex w-full items-center gap-3 rounded-lg px-4 py-3 transition-all duration-300 hover:bg-primary/10"
                >
                  <GraduationCap className="h-4 w-4 text-primary" />
                  <span className="flex-1 text-left text-sm font-medium group-hover:text-primary">Online Class</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-300 ${isOnlineClassOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {isOnlineClassOpen && (
                  <div className="ml-6 mt-2 flex flex-col gap-1 border-l-2 border-primary/20 pl-4 animate-in fade-in slide-in-from-top-2 duration-300">
                    <Link
                      href="/dashboard"
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-300 hover:bg-primary/10 hover:text-primary"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <LayoutDashboard className="h-4 w-4" />
                      Dashboard
                    </Link>
                    <Link
                      href="/instructor-registration"
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-300 hover:bg-primary/10 hover:text-primary"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <UserCheck className="h-4 w-4" />
                      Instructor Registration
                    </Link>
                    <Link
                      href="/student-registration"
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-300 hover:bg-primary/10 hover:text-primary"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <UserPlus className="h-4 w-4" />
                      Student Registration
                    </Link>
                    <Link
                      href="/become-tutor"
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-300 hover:bg-primary/10 hover:text-primary"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <Award className="h-4 w-4" />
                      Become a Tutor
                    </Link>
                    <Link
                      href="/courses"
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-300 hover:bg-primary/10 hover:text-primary"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <BookOpen className="h-4 w-4" />
                      Courses
                    </Link>
                  </div>
                )}
              </div>

              <Link
                href="/contact"
                className="group flex items-center gap-3 rounded-lg px-4 py-3 transition-all duration-300 hover:bg-primary/10 hover:pl-6 animate-in fade-in slide-in-from-left-4 duration-300"
                onClick={() => setIsMenuOpen(false)}
                style={{ animationDelay: "300ms" }}
              >
                <Phone className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium group-hover:text-primary">Contact Us</span>
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}

export default Header

import Link from "next/link"
import { Facebook, Twitter, Youtube, Instagram, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <span className="text-lg font-bold text-primary-foreground">STP</span>
              </div>
              <span className="text-lg font-semibold">Smart Teacher Platform</span>
            </div>
            <p className="mb-4 text-pretty text-sm text-muted-foreground">
              Let&apos;s Learn, Create and Grow Together! Inspiring children and families to learn creativity from fun
              educational experiences.
            </p>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Button>
              <Button variant="ghost" size="icon">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </Button>
              <Button variant="ghost" size="icon">
                <Youtube className="h-5 w-5" />
                <span className="sr-only">YouTube</span>
              </Button>
              <Button variant="ghost" size="icon">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Button>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="#home" className="text-muted-foreground transition-colors hover:text-foreground">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#about" className="text-muted-foreground transition-colors hover:text-foreground">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#kids" className="text-muted-foreground transition-colors hover:text-foreground">
                  Kid&apos;s Corner
                </Link>
              </li>
              <li>
                <Link href="#blog" className="text-muted-foreground transition-colors hover:text-foreground">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold">Resources</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="#cyber-safety" className="text-muted-foreground transition-colors hover:text-foreground">
                  Cyber Safety
                </Link>
              </li>
              <li>
                <Link href="#classes" className="text-muted-foreground transition-colors hover:text-foreground">
                  Online Classes
                </Link>
              </li>
              <li>
                <Link href="#youtube" className="text-muted-foreground transition-colors hover:text-foreground">
                  YouTube Channel
                </Link>
              </li>
              <li>
                <Link href="#tutor" className="text-muted-foreground transition-colors hover:text-foreground">
                  Become a Tutor
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 text-muted-foreground" />
                <a
                  href="mailto:info@smartteacherplatform.ca"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  info@smartteacherplatform.ca
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Smart Teacher Platform. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

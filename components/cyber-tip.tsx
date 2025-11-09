import { Shield, AlertTriangle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function CyberTip() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
          <CardContent className="p-8 md:p-12">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2">
                  <Shield className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium text-primary">Cyber Safety Tip Of The Week</span>
                </div>
                <h2 className="mb-4 text-3xl font-bold md:text-4xl">Update Your Software Regularly</h2>
                <p className="text-pretty text-lg text-muted-foreground">
                  Keeping your software up to date is one of the simplest yet most effective ways to protect yourself
                  online. Updates often include critical security patches that protect against new threats.
                </p>
              </div>
              <div className="relative flex items-center justify-center">
                <div className="relative flex h-64 w-64 items-center justify-center rounded-full bg-primary/10">
                  <div className="absolute inset-0 animate-ping rounded-full bg-primary/20" />
                  <div className="relative flex h-48 w-48 items-center justify-center rounded-full bg-primary/20">
                    <AlertTriangle className="h-24 w-24 text-primary" />
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

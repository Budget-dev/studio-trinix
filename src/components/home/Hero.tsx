
import Link from "next/link"
import Image from "next/image"
import { ShieldCheck, ArrowRight, Zap, Target } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export function Hero() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-bg')

  return (
    <section className="relative overflow-hidden pt-20 pb-16 md:pt-32 md:pb-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-wider">
              <Zap className="w-3 h-3 fill-primary" />
              Now Enrolling for 2024
            </div>
            <h1 className="font-headline text-5xl md:text-7xl font-bold leading-tight text-secondary">
              Master the Art of <br />
              <span className="text-primary italic">Cyber Defense</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">
              From foundational networking to advanced penetration testing, gain the elite skills required to protect the digital frontier.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="h-14 px-8 text-lg font-semibold group shadow-lg shadow-primary/20" asChild>
                <Link href="/courses">
                  Browse Catalog
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-semibold border-2" asChild>
                <Link href="/dashboard">View Demo Path</Link>
              </Button>
            </div>
            <div className="flex items-center gap-6 pt-4 grayscale opacity-60">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5" />
                <span className="text-sm font-medium">Industry Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                <span className="text-sm font-medium">Hands-on Labs</span>
              </div>
            </div>
          </div>
          
          <div className="relative animate-in fade-in slide-in-from-right-8 duration-1000">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <Image 
                src={heroImg?.imageUrl || ""}
                alt={heroImg?.description || ""}
                width={800}
                height={600}
                data-ai-hint={heroImg?.imageHint}
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 to-transparent pointer-events-none" />
            </div>
            {/* Floating Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-secondary/10 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  )
}

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { ArrowRight } from "lucide-react"

export function Hero() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-bg')

  return (
    <section className="relative pt-6 pb-12 md:pt-10 md:pb-16 bg-[#E6F7FF] min-h-[60vh] flex items-center overflow-hidden">
      <div className="container mx-auto px-4 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
          <div className="space-y-6 md:space-y-8 max-w-xl z-10 pr-8 md:pr-16 lg:pr-20">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/90 border border-[#00CCFF]/20 text-[9px] font-bold text-[#00CCFF] uppercase tracking-[0.1em] shadow-sm">
              The Future of Indian Cyber Defense
            </div>
            
            <div className="space-y-1">
              <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] text-[#0F172A] tracking-tighter">
                Make India<br />
                More<br />
                <div className="glitch-wrapper">
                  <span className="glitch-text text-4xl md:text-5xl lg:text-6xl inline-block break-words">
                    Cyberpowerful
                    <span aria-hidden="true">Cyberpowerful</span>
                    <span aria-hidden="true">Cyberpowerful</span>
                  </span>
                </div>
              </h1>
            </div>
            
            <p className="text-base md:text-lg text-[#64748B] leading-relaxed max-w-md font-medium">
              Empowering organizations and individuals with state-of-the-art cybersecurity solutions, specialized cloud infrastructure, and world-class training.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button 
                size="lg" 
                asChild
              >
                <Link href="/auth/register" className="flex items-center gap-2">
                  Get Started
                  <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                asChild
              >
                <Link href="/courses">Explore Trainings</Link>
              </Button>
            </div>
          </div>
          
          <div className="relative w-full max-w-md mx-auto aspect-square lg:mt-0 flex items-center justify-center">
            <div className="relative w-full h-full p-1.5">
              <div className="absolute inset-0 border border-[#00CCFF]/20 rounded-[2.5rem] pointer-events-none" />
              <div className="relative w-full h-full bg-[#0F172A] rounded-[2rem] overflow-hidden shadow-lg">
                <Image 
                  src={heroImg?.imageUrl || "https://picsum.photos/seed/desk/800/800"}
                  alt="Cybersecurity Workspace"
                  fill
                  data-ai-hint="cybersecurity ai"
                  className="object-cover opacity-90"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/30 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
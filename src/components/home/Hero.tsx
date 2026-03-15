import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative pt-20 pb-24 bg-[#0F172A] min-h-[85vh] flex items-center overflow-hidden">
      {/* Background Image with Blur and Overlay */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="https://ramsinfosolutions.com/wp-content/uploads/2025/09/slider_bg2-1.jpg"
          alt="Cybersecurity Background"
          fill
          className="object-cover opacity-30 blur-sm"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/80 to-transparent" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 max-w-2xl">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#00CCFF]/10 border border-[#00CCFF]/20 text-[10px] font-bold text-[#00CCFF] uppercase tracking-[0.15em] shadow-lg backdrop-blur-sm">
              The Future of Indian Cyber Defense
            </div>
            
            <div className="space-y-2">
              <h1 className="font-headline text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] text-white tracking-tighter">
                Make India<br />
                More<br />
                <div className="glitch-wrapper pt-2">
                  <span className="glitch-text text-4xl md:text-5xl lg:text-6xl inline-block">
                    Cyberpowerful
                    <span aria-hidden="true">Cyberpowerful</span>
                    <span aria-hidden="true">Cyberpowerful</span>
                  </span>
                </div>
              </h1>
            </div>
            
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-lg font-medium">
              Empowering organizations and individuals with state-of-the-art cybersecurity solutions, specialized cloud infrastructure, and world-class training.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 pt-4">
              <Button 
                size="lg" 
                asChild
                className="bg-[#00CCFF] hover:bg-[#00B8E6] text-white"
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
                className="border-white/20 text-white hover:bg-white/10"
              >
                <Link href="/courses">Explore Trainings</Link>
              </Button>
            </div>
          </div>
          
          <div className="relative w-full max-w-lg mx-auto aspect-square flex items-center justify-center">
            <div className="relative w-full h-full p-2">
              <div className="absolute inset-0 border-2 border-[#00CCFF]/20 rounded-[3rem] animate-pulse" />
              <div className="relative w-full h-full bg-[#0F172A] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white/10">
                <Image 
                  src="https://ramsinfosolutions.com/wp-content/uploads/2025/09/ai-cybersecurity.jpg"
                  alt="Cybersecurity Intelligence"
                  fill
                  className="object-cover opacity-90"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/40 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
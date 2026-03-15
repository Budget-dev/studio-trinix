import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export function Hero() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-bg')

  return (
    <section className="relative pt-8 pb-16 md:pt-16 md:pb-24 bg-[#E6F7FF] min-h-[75vh] flex items-center overflow-hidden">
      <div className="container mx-auto px-4 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-6 md:space-y-8 max-w-xl z-10">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/90 border border-[#00CCFF]/20 text-[10px] font-bold text-[#00CCFF] uppercase tracking-[0.1em] shadow-sm">
              The Future of Indian Cyber Defense
            </div>
            
            <div className="space-y-1">
              <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] text-[#0F172A] tracking-tighter">
                Make India<br />
                More<br />
                <span className="text-[#00CCFF] inline-block">Cyberpowerful</span>
              </h1>
            </div>
            
            <p className="text-base md:text-lg text-[#64748B] leading-relaxed max-w-md font-medium">
              Empowering organizations and individuals with state-of-the-art cybersecurity solutions, specialized cloud infrastructure, and world-class training.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button 
                size="lg" 
                className="h-14 px-8 text-[12px] font-bold bg-[#00CCFF] hover:bg-[#00B8E6] text-white rounded-xl shadow-lg shadow-[#00CCFF]/20 uppercase tracking-widest"
                asChild
              >
                <Link href="/auth/register">Get Started</Link>
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="h-14 px-8 text-[12px] font-bold border-2 border-[#0F172A] text-[#0F172A] hover:bg-[#0F172A] hover:text-white rounded-xl transition-all duration-300 uppercase tracking-widest bg-transparent"
                asChild
              >
                <Link href="/courses">Explore Courses</Link>
              </Button>
            </div>
          </div>
          
          <div className="relative w-full max-w-lg mx-auto aspect-square lg:mt-0 flex items-center justify-center">
            <div className="relative w-full h-full p-2">
              <div className="absolute inset-0 border border-[#00CCFF]/20 rounded-[3rem] pointer-events-none" />
              <div className="relative w-full h-full bg-[#0F172A] rounded-[2.5rem] overflow-hidden shadow-xl">
                <Image 
                  src={heroImg?.imageUrl || "https://picsum.photos/seed/desk/800/800"}
                  alt="Cybersecurity Workspace"
                  fill
                  data-ai-hint="cybersecurity workspace"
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

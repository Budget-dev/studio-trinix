import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export function Hero() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-bg')

  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 bg-[#E6F7FF] min-h-[85vh] flex items-center overflow-hidden">
      <div className="container mx-auto px-4 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 md:space-y-12 max-w-2xl z-10">
            <div className="inline-flex items-center px-5 py-2 rounded-full bg-white/90 border border-[#00CCFF]/20 text-[11px] font-bold text-[#00CCFF] uppercase tracking-[0.15em] shadow-sm">
              The Future of Indian Cyber Defense
            </div>
            
            <div className="space-y-0">
              <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] text-[#0F172A] tracking-tighter">
                Make India<br />
                More<br />
                <span className="text-[#00CCFF] block break-words">Cyberpowerful</span>
              </h1>
            </div>
            
            <p className="text-lg md:text-xl text-[#64748B] leading-relaxed max-w-lg font-medium">
              Empowering organizations and individuals with state-of-the-art cybersecurity solutions, specialized cloud infrastructure, and world-class training.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 pt-4">
              <Button 
                size="lg" 
                className="h-16 px-10 text-[13px] font-bold bg-[#00CCFF] hover:bg-[#00B8E6] text-white rounded-xl shadow-xl shadow-[#00CCFF]/20 uppercase tracking-widest"
                asChild
              >
                <Link href="/auth/register">Get Started</Link>
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="h-16 px-10 text-[13px] font-bold border-2 border-[#0F172A] text-[#0F172A] hover:bg-[#0F172A] hover:text-white rounded-xl transition-all duration-300 uppercase tracking-widest bg-transparent"
                asChild
              >
                <Link href="/courses">Explore Courses</Link>
              </Button>
            </div>
          </div>
          
          <div className="relative w-full aspect-[4/3] lg:aspect-square mt-12 lg:mt-0 flex items-center justify-center">
            {/* Removed negative inset to prevent component from going outside the container */}
            <div className="relative w-full h-full p-4">
              <div className="absolute inset-0 border-2 border-[#00CCFF]/20 rounded-[4rem] pointer-events-none" />
              <div className="relative w-full h-full bg-[#0F172A] rounded-[3.5rem] overflow-hidden shadow-2xl">
                <Image 
                  src={heroImg?.imageUrl || "https://picsum.photos/seed/desk/800/800"}
                  alt="Cybersecurity Workspace"
                  fill
                  data-ai-hint="cybersecurity workspace"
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

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export function Hero() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-bg')

  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 bg-[#E6F7FF] min-h-[80vh] flex items-center overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="space-y-6 md:space-y-10 max-w-3xl z-10">
            <div className="inline-flex items-center px-5 py-2 rounded-full bg-white/90 border border-[#00CCFF]/20 text-[11px] font-bold text-[#00CCFF] uppercase tracking-[0.15em] shadow-sm">
              The Future of Indian Cyber Defense
            </div>
            
            <div className="space-y-2">
              <h1 className="font-headline text-6xl md:text-8xl lg:text-[100px] font-bold leading-[1] text-[#0F172A] tracking-tight">
                Make India<br />
                More<br />
                <span className="text-[#00CCFF] block mt-2 break-words">Cyberpowerful</span>
              </h1>
            </div>
            
            <p className="text-lg md:text-xl text-[#64748B] leading-relaxed max-w-xl font-medium">
              Empowering organizations and individuals with state-of-the-art cybersecurity solutions, specialized cloud infrastructure, and world-class training.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 pt-4">
              <Button 
                size="lg" 
                className="h-16 px-10 text-sm font-bold bg-[#00CCFF] hover:bg-[#00B8E6] text-white rounded-xl shadow-xl shadow-[#00CCFF]/20 uppercase tracking-widest"
                asChild
              >
                <Link href="/auth/register">Get Started</Link>
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="h-16 px-10 text-sm font-bold border-2 border-[#0F172A] text-[#0F172A] hover:bg-[#0F172A] hover:text-white rounded-xl transition-all duration-300 uppercase tracking-widest"
                asChild
              >
                <Link href="/courses">Explore Courses</Link>
              </Button>
            </div>
          </div>
          
          <div className="relative w-full aspect-[4/3] lg:aspect-square mt-12 lg:mt-0">
            <div className="absolute inset-0 bg-[#0F172A] rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white/50">
              <Image 
                src={heroImg?.imageUrl || "https://picsum.photos/seed/desk/800/800"}
                alt="Cybersecurity Workspace"
                fill
                data-ai-hint="man landscape"
                className="object-cover opacity-95"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/30 to-transparent" />
            </div>
            {/* Decorative background element */}
            <div className="absolute -z-10 -bottom-20 -right-20 w-96 h-96 bg-[#00CCFF]/10 rounded-full blur-[120px]" />
          </div>
        </div>
      </div>
    </section>
  )
}

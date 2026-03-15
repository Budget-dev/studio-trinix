import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export function Hero() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-bg')

  return (
    <section className="relative pt-16 pb-24 md:pt-24 md:pb-32 bg-[#E6F7FF]">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 max-w-2xl">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/80 border border-primary/20 text-[10px] font-bold text-primary uppercase tracking-[0.2em]">
              The Future of Indian Cyber Defense
            </div>
            
            <h1 className="font-headline text-5xl md:text-8xl font-bold leading-[1.1] text-[#0F172A]">
              Make India More<br />
              <span className="text-[#00CCFF]">Cyberpowerful</span>
            </h1>
            
            <p className="text-lg md:text-xl text-[#64748B] leading-relaxed max-w-lg">
              Empowering organizations and individuals with state-of-the-art cybersecurity solutions, specialized cloud infrastructure, and world-class training.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                size="lg" 
                className="h-14 px-10 text-sm font-bold bg-[#00CCFF] hover:bg-[#00B8E6] text-white rounded-lg shadow-xl shadow-primary/20"
                asChild
              >
                <Link href="/auth/register">Get Started</Link>
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="h-14 px-10 text-sm font-bold border-2 border-[#0F172A] text-[#0F172A] hover:bg-[#0F172A] hover:text-white rounded-lg transition-all duration-300"
                asChild
              >
                <Link href="/courses">Explore Courses</Link>
              </Button>
            </div>
          </div>
          
          <div className="relative w-full aspect-square md:aspect-[4/3] lg:aspect-square">
            <div className="absolute inset-0 bg-[#0F172A] rounded-[2rem] overflow-hidden shadow-2xl">
              <Image 
                src={heroImg?.imageUrl || "https://picsum.photos/seed/desk/800/800"}
                alt="Cybersecurity Workspace"
                fill
                data-ai-hint="computer desk"
                className="object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0F172A]/40 to-transparent" />
            </div>
            {/* Soft decorative glow */}
            <div className="absolute -z-10 -bottom-10 -right-10 w-64 h-64 bg-[#00CCFF]/10 rounded-full blur-[100px]" />
          </div>
        </div>
      </div>
    </section>
  )
}
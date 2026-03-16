import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, ShieldCheck, Activity, Lock } from "lucide-react"

export function Hero() {
  return (
    <section className="relative pt-20 pb-24 bg-[#0F172A] min-h-[85vh] lg:min-h-screen flex items-center overflow-hidden">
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <div className="space-y-6 md:space-y-8 max-w-2xl text-center lg:text-left">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#00CCFF]/10 border border-[#00CCFF]/20 text-[9px] md:text-[10px] font-bold text-[#00CCFF] uppercase tracking-[0.15em] shadow-lg backdrop-blur-sm mx-auto lg:mx-0">
              The Future of Indian Cyber Defense
            </div>
            
            <div className="space-y-2">
              <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] md:leading-[1.05] text-white tracking-tighter">
                Make India<br className="hidden md:block" />
                More<br className="hidden md:block" />
                <div className="glitch-wrapper pt-2 max-w-full">
                  <span className="glitch-text text-3xl md:text-5xl lg:text-6xl inline-block">
                    Cyberpowerful
                    <span aria-hidden="true">Cyberpowerful</span>
                    <span aria-hidden="true">Cyberpowerful</span>
                  </span>
                </div>
              </h1>
            </div>
            
            <p className="text-base md:text-xl text-slate-300 leading-relaxed max-lg:mx-auto max-w-lg font-medium">
              Empowering organizations and individuals with state-of-the-art cybersecurity solutions, specialized cloud infrastructure, and world-class training.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 md:gap-6 pt-4">
              <Button 
                size="lg" 
                asChild
                className="w-full sm:w-auto bg-[#00CCFF] hover:bg-[#00B8E6] text-white h-14"
              >
                <Link href="/auth/register" className="flex items-center justify-center gap-2">
                  Get Started
                  <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
              
              <Link href="/courses" className="continue-application w-full sm:w-auto justify-center">
                <div>
                  <div className="pencil" />
                  <div className="folder">
                    <div className="top">
                      <svg viewBox="0 0 24 27">
                        <path d="M1,0 L23,0 C23.5522847,-1.01453063e-16 24,0.44771525 24,1 L24,8.17157288 C24,8.70200585 23.7892863,9.21071368 23.4142136,9.58578644 L20.5857864,12.4142136 C20.2107137,12.7892863 20,13.2979941 20,13.8284271 L20,26 C20,26.5522847 19.5522847,27 19,27 L1,27 C0.44771525,27 6.76353751e-17,26.5522847 0,26 L0,1 C-6.76353751e-17,0.44771525 0.44771525,1.01453063e-16 1,0 Z" />
                      </svg>
                    </div>
                    <div className="paper" />
                  </div>
                </div>
                Explore Trainings
              </Link>
            </div>
          </div>
          
          <div className="relative w-full max-w-md md:max-w-lg mx-auto aspect-square flex items-center justify-center lg:mt-0 mt-12">
            <div className="relative w-full h-full p-2">
              <div className="absolute inset-0 border-2 border-[#00CCFF]/20 rounded-[2rem] md:rounded-[3rem] animate-pulse" />
              <div className="relative w-full h-full bg-[#0F172A] rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white/10">
                <Image 
                  src="https://ramsinfosolutions.com/wp-content/uploads/2025/09/ai-cybersecurity.jpg"
                  alt="Cybersecurity Intelligence"
                  fill
                  className="object-cover opacity-90"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/40 to-transparent" />
                
                {/* Floating UI Elements */}
                <div className="absolute top-6 left-6 animate-in fade-in slide-in-from-left-4 duration-700 delay-300">
                  <div className="bg-black/60 backdrop-blur-md border border-[#00CCFF]/30 p-3 rounded-xl shadow-xl">
                    <div className="flex items-center gap-2">
                      <div className="bg-[#00CCFF] p-1.5 rounded-lg">
                        <ShieldCheck className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Status</p>
                        <p className="text-[10px] font-bold text-white leading-none">SYSTEM SECURE</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute top-[72%] -right-8 -translate-y-1/2 animate-in fade-in slide-in-from-right-4 duration-700 delay-500">
                  <div className="bg-black/60 backdrop-blur-md border border-red-500/30 p-3 rounded-xl shadow-xl">
                    <div className="flex items-center gap-2">
                      <div className="bg-red-500/20 p-1.5 rounded-lg border border-red-500/40">
                        <Activity className="w-4 h-4 text-red-500 animate-pulse" />
                      </div>
                      <div>
                        <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Live Threat</p>
                        <p className="text-[10px] font-bold text-white leading-none">0 ATTACKS DETECTED</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[85%] animate-in fade-in slide-in-from-bottom-4 duration-700 delay-700">
                  <div className="bg-[#00CCFF]/10 backdrop-blur-md border border-[#00CCFF]/20 p-4 rounded-2xl shadow-2xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="bg-[#00CCFF] w-8 h-8 rounded-full flex items-center justify-center shadow-lg shadow-[#00CCFF]/40">
                        <Lock className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-white uppercase tracking-widest leading-none">Encryption Active</p>
                        <p className="text-[8px] font-medium text-slate-300 mt-1">256-BIT QUANTUM SHIELD</p>
                      </div>
                    </div>
                    <div className="h-1.5 w-16 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-[#00CCFF] w-[75%] animate-pulse" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

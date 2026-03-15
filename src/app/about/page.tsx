'use client';

import Image from "next/image";
import { Shield, FlaskConical, Zap } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Hero Section */}
      <section className="pt-20 pb-16 text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold text-[#0F172A] mb-6 leading-tight">
            Pioneering the Future of <span className="text-[#00CCFF]">Digital Security</span>
          </h1>
          <p className="text-[#64748B] text-base md:text-lg max-w-2xl mx-auto leading-relaxed font-medium">
            Trinix Global is a world-class technology leader dedicated to fortifying the 
            digital landscape through education, innovation, and robust infrastructure.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="font-headline text-3xl font-bold text-[#0F172A]">Our Story</h2>
              <div className="space-y-4 text-[#64748B] text-sm md:text-base leading-relaxed font-medium">
                <p>
                  Founded on the principles of integrity and technical excellence, Trinix 
                  Global emerged as a response to the growing complexities of the cyber 
                  world. We began as a small team of enthusiasts with a singular vision: to 
                  demystify technology and make security accessible to all.
                </p>
                <p>
                  Over the years, we have evolved into a comprehensive global entity, 
                  bridging the gap between advanced cybersecurity solutions and high-end 
                  professional training. Our journey is defined by the successes of our 
                  students and the resilience of the systems we protect.
                </p>
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <div className="bg-[#E6F7FF] border border-[#00CCFF]/20 rounded-xl p-6 min-w-[160px]">
                  <div className="text-[#00CCFF] text-2xl font-bold mb-1">10+</div>
                  <div className="text-[#64748B] text-[10px] font-bold uppercase tracking-wider">Years Experience</div>
                </div>
                <div className="bg-[#E6F7FF] border border-[#00CCFF]/20 rounded-xl p-6 min-w-[160px]">
                  <div className="text-[#00CCFF] text-2xl font-bold mb-1">50k+</div>
                  <div className="text-[#64748B] text-[10px] font-bold uppercase tracking-wider">Global Alumni</div>
                </div>
              </div>
            </div>

            <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl">
              <Image 
                src="https://picsum.photos/seed/trinix-team/800/600" 
                alt="Our Team" 
                fill 
                data-ai-hint="team meeting"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-6xl text-center">
          <div className="mb-16">
            <h2 className="font-headline text-3xl font-bold text-[#0F172A] mb-4">Our Mission to Secure India</h2>
            <div className="w-20 h-1 bg-[#00CCFF] mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Mission Card 1 */}
            <div className="bg-white p-10 rounded-[2rem] shadow-sm border border-slate-50 flex flex-col items-center text-center">
              <div className="bg-[#E6F7FF] p-4 rounded-2xl mb-8">
                <Shield className="w-6 h-6 text-[#00CCFF]" />
              </div>
              <h3 className="font-headline text-xl font-bold text-[#0F172A] mb-4">National Defense</h3>
              <p className="text-[#64748B] text-[13px] leading-relaxed font-medium">
                Empowering Indian organizations with sovereign security protocols to protect 
                critical national assets and data privacy.
              </p>
            </div>

            {/* Mission Card 2 (Highlighted) */}
            <div className="bg-white p-10 rounded-[2rem] shadow-md border-2 border-[#00CCFF] flex flex-col items-center text-center relative md:-translate-y-4">
              <div className="bg-[#E6F7FF] p-4 rounded-2xl mb-8">
                <FlaskConical className="w-6 h-6 text-[#00CCFF]" />
              </div>
              <h3 className="font-headline text-xl font-bold text-[#0F172A] mb-4">Skill Development</h3>
              <p className="text-[#64748B] text-[13px] leading-relaxed font-medium">
                Bridging the cybersecurity skills gap by training over 100,000 Indian 
                professionals in advanced threat detection and defense.
              </p>
            </div>

            {/* Mission Card 3 */}
            <div className="bg-white p-10 rounded-[2rem] shadow-sm border border-slate-50 flex flex-col items-center text-center">
              <div className="bg-[#E6F7FF] p-4 rounded-2xl mb-8">
                <Zap className="w-6 h-6 text-[#00CCFF]" />
              </div>
              <h3 className="font-headline text-xl font-bold text-[#0F172A] mb-4">Innovation First</h3>
              <p className="text-[#64748B] text-[13px] leading-relaxed font-medium">
                Promoting indigenous R&D to create security solutions tailored for the unique 
                challenges of the Indian digital economy.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

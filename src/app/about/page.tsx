'use client';

import Image from "next/image";
import { Target, TrendingUp, Gem, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function AboutPage() {
  const logos = [
    "https://ramsinfosolutions.com/wp-content/uploads/2025/09/19.avif",
    "https://ramsinfosolutions.com/wp-content/uploads/2025/09/5.avif",
    "https://ramsinfosolutions.com/wp-content/uploads/2025/09/2.avif",
    "https://ramsinfosolutions.com/wp-content/uploads/2025/09/1.avif",
  ];

  const scrollingLogos = [...logos, ...logos, ...logos, ...logos];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[400px] md:h-[550px] flex items-center justify-center overflow-hidden">
        <Image 
          src="https://ramsinfosolutions.com/wp-content/uploads/2025/09/About-.avif" 
          alt="About Trinix Global" 
          fill 
          className="object-cover brightness-50"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0F172A]/60" />
        <div className="relative z-10 text-center animate-in fade-in zoom-in-95 duration-1000">
          <h1 className="font-headline text-6xl md:text-8xl font-bold text-white tracking-tighter">
            ABOUT <span className="text-[#00CCFF]">US</span>
          </h1>
          <p className="text-slate-300 font-medium uppercase tracking-[0.3em] text-xs mt-4">
            Fortifying the Digital Frontier
          </p>
        </div>
      </section>

      {/* What Drives Us Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">
              What Drives Us?
            </h2>
            <div className="w-20 h-1.5 bg-[#00CCFF] mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Our Mission */}
            <div className="bg-white p-12 rounded-[2rem] shadow-xl shadow-blue-900/5 flex flex-col items-center text-center border border-slate-100 hover:-translate-y-2 transition-all duration-500 group animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
              <div className="mb-10 p-5 bg-red-50 rounded-2xl group-hover:bg-red-500 group-hover:rotate-12 transition-all duration-500">
                <Target className="w-10 h-10 text-red-500 group-hover:text-white" />
              </div>
              <h3 className="font-headline text-2xl font-bold text-[#0F172A] mb-6">Our Mission</h3>
              <p className="text-[#64748B] text-sm leading-relaxed font-medium">
                At Trinix Global, we are passionate about empowering individuals and 
                organizations to stay ahead in today's rapidly evolving digital world. We specialize in industry-focused programs designed to build strong technical expertise.
              </p>
            </div>

            {/* Our Vision */}
            <div className="bg-white p-12 rounded-[2rem] shadow-xl shadow-blue-900/5 flex flex-col items-center text-center border border-slate-100 hover:-translate-y-2 transition-all duration-500 group animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
              <div className="mb-10 p-5 bg-blue-50 rounded-2xl group-hover:bg-blue-500 group-hover:rotate-12 transition-all duration-500">
                <TrendingUp className="w-10 h-10 text-blue-500 group-hover:text-white" />
              </div>
              <h3 className="font-headline text-2xl font-bold text-[#0F172A] mb-6">Our Vision</h3>
              <p className="text-[#64748B] text-sm leading-relaxed font-medium">
                To be a leading institute in cybersecurity education, recognized for producing 
                skilled professionals who protect digital ecosystems, drive innovation, and 
                raise the standard of security practices worldwide.
              </p>
            </div>

            {/* Core Values */}
            <div className="bg-white p-12 rounded-[2rem] shadow-xl shadow-blue-900/5 flex flex-col items-start text-left border border-slate-100 hover:-translate-y-2 transition-all duration-500 group animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
              <div className="mb-10 p-5 bg-yellow-50 rounded-2xl self-center group-hover:bg-yellow-500 group-hover:rotate-12 transition-all duration-500">
                <Gem className="w-10 h-10 text-yellow-600 group-hover:text-white" />
              </div>
              <h3 className="font-headline text-2xl font-bold text-[#0F172A] mb-8 self-center">Core Values</h3>
              <ul className="space-y-5 w-full">
                {["Excellence in Learning", "Integrity", "Innovation", "Collaboration", "Social Responsibility"].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-4 text-sm font-bold text-[#0F172A]">
                    <div className="bg-[#E6F7FF] p-1.5 rounded-full shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-[#00CCFF]" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Main About Content Section */}
      <section className="bg-[#0F172A] py-28 overflow-hidden relative">
        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-10 text-left animate-in fade-in slide-in-from-left-12 duration-1000">
              <h2 className="font-headline text-4xl md:text-6xl font-bold text-white leading-[1.1]">
                About Us – <span className="text-[#00CCFF]">Trinix Global</span>
              </h2>
              <div className="space-y-8 text-slate-300 text-base md:text-lg leading-relaxed font-medium">
                <p>
                  At Trinix Global, we are passionate about empowering individuals and 
                  organizations to stay ahead in today's rapidly evolving digital world. As a 
                  premier cybersecurity training institute, we specialize in delivering 
                  industry-focused programs designed to build strong technical expertise and 
                  practical skills.
                </p>
                <p>
                  With a team of experienced trainers and real-world practitioners, we offer 
                  hands-on learning in areas such as ethical hacking, network security, cloud 
                  security, incident response, risk management, and compliance. Our 
                  curriculum blends theory with practical labs, ensuring learners gain the 
                  confidence to tackle real-life security challenges.
                </p>
              </div>
            </div>
            <div className="relative aspect-square w-full max-w-xl mx-auto lg:ml-auto animate-in fade-in slide-in-from-right-12 duration-1000">
              <div className="absolute inset-0 border-2 border-dashed border-[#00CCFF]/30 rounded-[3rem] animate-[spin_30s_linear_infinite]" />
              <div className="relative w-full h-full p-10">
                <Image 
                  src="https://ramsinfosolutions.com/wp-content/uploads/2025/09/cta1-1.webp" 
                  alt="Expert Specialist" 
                  fill 
                  className="object-contain"
                  data-ai-hint="professional cybersecurity woman"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#00CCFF]/5 rounded-full blur-[120px]" />
      </section>

      {/* Scrolling Logo Bar */}
      <section className="py-24 bg-white border-b border-slate-100 overflow-hidden">
        <div className="container mx-auto px-4 mb-12">
          <p className="font-headline font-bold text-[#0F172A] text-xs text-center uppercase tracking-[0.4em] opacity-60">
            Students Placed at Top Companies
          </p>
        </div>
        
        <div className="relative flex overflow-hidden group">
          <div className="flex space-x-24 animate-infinite-scroll py-8 items-center">
            {scrollingLogos.map((logo, idx) => (
              <div key={idx} className="flex-shrink-0 w-[200px] h-16 relative hover:scale-110 transition-transform duration-300 cursor-pointer">
                <Image 
                  src={logo} 
                  alt={`Partner Logo ${idx}`} 
                  fill 
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-[#020617] py-28 text-center relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 animate-in fade-in slide-in-from-top-8 duration-1000">
          <h2 className="font-headline text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">
            Ready to Lead the <span className="text-[#00CCFF]">Cyber Revolution?</span>
          </h2>
          <p className="text-slate-400 text-lg md:text-xl mb-14 max-w-3xl mx-auto font-medium leading-relaxed">
            Enroll now and unlock elite opportunities in the world's most critical industry.
          </p>
          
          <div className="flex justify-center">
            <Button size="lg" className="bg-[#00CCFF] hover:bg-[#00B8E6] text-white font-bold h-16 px-14 rounded-2xl flex items-center gap-4 transition-all hover:scale-105 shadow-2xl shadow-[#00CCFF]/20" asChild>
              <Link href="/contact">
                Book Secure Demo <ArrowRight className="w-6 h-6" />
              </Link>
            </Button>
          </div>
        </div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]" />
      </section>
    </div>
  );
}

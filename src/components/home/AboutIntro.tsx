
'use client';

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function AboutIntro() {
  const introImg = PlaceHolderImages.find(img => img.id === 'about-intro-person');

  return (
    <section className="bg-background py-16 md:py-24 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 max-w-2xl animate-in fade-in slide-in-from-left-8 duration-700">
            <h2 className="font-headline text-3xl md:text-4xl lg:text-5xl font-bold text-[#0F172A] leading-tight tracking-tight">
              About Us – <span className="text-[#00CCFF]">Trinix Global</span>
            </h2>
            
            <div className="space-y-6 text-[#64748B] text-sm md:text-base leading-relaxed font-medium">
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
              
              <p>
                Whether you're an aspiring professional, a corporate team, or an 
                organization looking to upskill your workforce, Trinix Global provides the 
                tools, knowledge, and guidance to secure your future in cybersecurity. We 
                are committed to helping you achieve excellence and become part of the 
                next generation of cybersecurity leaders.
              </p>
            </div>

            <Button 
              size="lg" 
              className="bg-[#00CCFF] hover:bg-[#00B8E6] text-white font-bold uppercase tracking-widest text-[10px] h-12 px-10 rounded-xl shadow-lg shadow-[#00CCFF]/20 transition-all hover:-translate-y-1"
              asChild
            >
              <Link href="/about" className="flex items-center gap-2">
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>

          <div className="relative aspect-[4/3] lg:aspect-square w-full max-w-xl mx-auto animate-in fade-in slide-in-from-right-8 duration-700">
            <div className="absolute inset-0 bg-[#00CCFF]/5 rounded-[3rem] -rotate-3 scale-105" />
            <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white">
              <Image 
                src={introImg?.imageUrl || "https://ramsinfosolutions.com/wp-content/uploads/2025/09/cta1-1.webp"}
                alt="Trinix Expert" 
                fill 
                className="object-cover"
                data-ai-hint="professional woman"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0F172A]/20 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

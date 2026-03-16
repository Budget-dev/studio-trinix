'use client';

import Image from "next/image";
import { Users, Briefcase, FileCheck, Trophy } from "lucide-react";

const BENEFITS = [
  {
    title: "Real-Time Experts",
    description: "Our institute has expert trainers who are passionate about sharing their knowledge and helping students achieve their goals.",
    icon: Users,
    position: "left-top"
  },
  {
    title: "Project Assistance",
    description: "We believe practical knowledge is more important than theory. Work on real-life projects and get hands-on experience.",
    icon: Briefcase,
    position: "left-bottom"
  },
  {
    title: "Interview Prep",
    description: "Comprehensive interview preparation covering technical questions and real-life scenarios for what companies expect.",
    icon: FileCheck,
    position: "right-top"
  },
  {
    title: "100% Placement",
    description: "Strong track record of placing students in cybersecurity jobs. We have industry connections and dedicated assistance.",
    icon: Trophy,
    position: "right-bottom"
  }
];

export function Difference() {
  const leftCards = BENEFITS.filter(b => b.position.startsWith('left'));
  const rightCards = BENEFITS.filter(b => b.position.startsWith('right'));

  return (
    <section className="bg-white py-20 md:py-28 overflow-hidden">
      <div className="container mx-auto px-4">
        <h2 className="font-headline text-3xl md:text-5xl font-bold text-[#0F172A] text-center mb-16 md:mb-20 tracking-tight">
          What Makes Us Different
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-center max-w-7xl mx-auto">
          {/* Left Column */}
          <div className="space-y-6 md:space-y-8 order-2 lg:order-1">
            {leftCards.map((benefit, idx) => (
              <div 
                key={idx} 
                className="bg-white p-6 md:p-8 rounded-[1.5rem] border-2 border-slate-50 shadow-sm hover:shadow-xl hover:border-[#00CCFF]/30 transition-all duration-300 group relative overflow-hidden"
              >
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-transparent group-hover:bg-[#00CCFF] transition-colors" />
                <div className="flex flex-col gap-4">
                  <div className="bg-[#E6F7FF] p-3.5 rounded-2xl w-fit group-hover:bg-[#00CCFF] transition-colors">
                    <benefit.icon className="w-6 h-6 text-[#00CCFF] group-hover:text-white" />
                  </div>
                  <div>
                    <h3 className="font-headline text-lg md:text-xl font-bold text-[#0F172A] mb-2 md:mb-3">{benefit.title}</h3>
                    <p className="text-[#64748B] text-xs md:text-sm leading-relaxed font-medium">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Center Image */}
          <div className="relative aspect-square w-full max-w-[280px] md:max-w-md mx-auto order-1 lg:order-2 mb-12 lg:mb-0">
            <div className="relative w-full h-full p-2">
              <div className="absolute inset-0 border-2 border-dashed border-[#00CCFF]/20 rounded-[2rem] md:rounded-[3rem] animate-[spin_20s_linear_infinite]" />
              <div className="relative w-full h-full rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white">
                <Image 
                  src="https://ramsinfosolutions.com/wp-content/uploads/2025/09/cyber-security-concept_23-2148535360.avif"
                  alt="Cybersecurity Concept"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6 md:space-y-8 order-3">
            {rightCards.map((benefit, idx) => (
              <div 
                key={idx} 
                className="bg-white p-6 md:p-8 rounded-[1.5rem] border-2 border-slate-50 shadow-sm hover:shadow-xl hover:border-[#00CCFF]/30 transition-all duration-300 group relative overflow-hidden"
              >
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-transparent group-hover:bg-[#00CCFF] transition-colors" />
                <div className="flex flex-col gap-4">
                  <div className="bg-[#E6F7FF] p-3.5 rounded-2xl w-fit group-hover:bg-[#00CCFF] transition-colors">
                    <benefit.icon className="w-6 h-6 text-[#00CCFF] group-hover:text-white" />
                  </div>
                  <div>
                    <h3 className="font-headline text-lg md:text-xl font-bold text-[#0F172A] mb-2 md:mb-3">{benefit.title}</h3>
                    <p className="text-[#64748B] text-xs md:text-sm leading-relaxed font-medium">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

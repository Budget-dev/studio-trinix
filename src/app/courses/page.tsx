
'use client';

import { Shield, BarChart3, Radio, Key, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

const PROGRAMS = [
  {
    title: "SOC Training Elite",
    description: "Comprehensive foundation for Security Operations Center analysts. Incident detection, investigation, and response workflows.",
    icon: Shield,
    footerLeft: "L1 - L3 Levels",
    href: "#"
  },
  {
    title: "SIEM Mastery",
    description: "Deep dive into log management and visibility with IBM QRadar, Splunk, Microsoft Sentinel, and Wazuh.",
    icon: BarChart3,
    footerLeft: "4-Platform Track",
    href: "#"
  },
  {
    title: "EDR & Endpoint Security",
    description: "Protect the frontline. Advanced Endpoint Detection and Response techniques utilizing top-tier EDR toolsets and forensics.",
    icon: Radio,
    footerLeft: "Hands-on Lab",
    href: "#"
  },
  {
    title: "PAM & EPM Architect",
    description: "Privileged Access Management and Endpoint Privilege Management strategies for modern identity-centric security.",
    icon: Key,
    footerLeft: "Identity Focus",
    href: "#"
  }
];

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold text-[#0F172A] mb-6 leading-tight">
            Master Modern <span className="text-[#00CCFF]">Cybersecurity</span>
          </h1>
          <p className="text-[#64748B] text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
            Industry-leading training programs for SOC Analysts, Security Engineers, and Cyber Specialists. 
            Learn hands-on with real-world enterprise tools.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Badge className="bg-[#E6F7FF] hover:bg-[#E6F7FF] text-[#00CCFF] border-none px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-full">
              SOC Analyst
            </Badge>
            <Badge className="bg-[#E6F7FF] hover:bg-[#E6F7FF] text-[#00CCFF] border-none px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-full">
              SIEM Solutions
            </Badge>
            <Badge className="bg-[#E6F7FF] hover:bg-[#E6F7FF] text-[#00CCFF] border-none px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-full">
              EDR & PAM
            </Badge>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="pb-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="mb-12">
            <h2 className="font-headline text-2xl font-bold text-[#0F172A] pb-2 border-b-4 border-[#00CCFF] w-fit">
              Our Specialized Programs
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROGRAMS.map((program, index) => (
              <div 
                key={index} 
                className="bg-white rounded-xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full"
              >
                <div className="bg-[#E6F7FF] p-3 rounded-xl w-fit mb-8">
                  <program.icon className="w-6 h-6 text-[#00CCFF]" />
                </div>
                
                <h3 className="font-headline text-xl font-bold text-[#0F172A] mb-4">
                  {program.title}
                </h3>
                
                <p className="text-[#64748B] text-sm leading-relaxed mb-10 flex-grow">
                  {program.description}
                </p>
                
                <div className="flex items-center justify-between pt-6 border-t border-slate-100 mt-auto">
                  <span className="text-[#00CCFF] text-[11px] font-bold uppercase tracking-wider">
                    {program.footerLeft}
                  </span>
                  <Link 
                    href={program.href}
                    className="flex items-center gap-1.5 text-[#0F172A] font-bold text-[11px] uppercase tracking-wider hover:text-[#00CCFF] transition-colors"
                  >
                    Details <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Logo Bar */}
      <section className="bg-slate-50 py-12 border-y border-slate-100">
        <div className="container mx-auto px-4 text-center">
          <p className="text-[#64748B] text-[10px] font-bold uppercase tracking-[0.2em] mb-8">
            Training Available for Enterprise Tools
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60">
            <span className="font-headline font-bold text-slate-700 text-sm md:text-base">IBM QRadar</span>
            <span className="font-headline font-bold text-slate-700 text-sm md:text-base">Splunk&gt;</span>
            <span className="font-headline font-bold text-slate-700 text-sm md:text-base">Microsoft Sentinel</span>
            <span className="font-headline font-bold text-slate-700 text-sm md:text-base">Wazuh</span>
            <span className="font-headline font-bold text-slate-700 text-sm md:text-base">CrowdStrike</span>
          </div>
        </div>
      </section>

      {/* Page Content Continues... (CTA is in separate common component) */}
    </div>
  );
}

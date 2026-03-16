'use client';

import { Shield, BarChart3, Radio, Key, ArrowRight, Activity, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

const PROGRAMS = [
  {
    id: "soc-training",
    title: "SOC Training",
    description: "Master Security Operations Center workflows. Specialized tracks for SOC Analyst and SOC Administration roles.",
    icon: Shield,
    footerLeft: "Analyst & Admin Track",
    href: "/trainings/soc-analyst"
  },
  {
    id: "siem-training",
    title: "SIEM Mastery",
    description: "Deep dive into enterprise log management with IBM QRadar, Splunk, Microsoft Sentinel, and Wazuh open-source SIEM.",
    icon: BarChart3,
    footerLeft: "Multi-Platform",
    href: "/trainings/qradar"
  },
  {
    id: "edr-training",
    title: "EDR & XDR Defense",
    description: "Advanced endpoint detection and response strategies. Hands-on training featuring Microsoft Defender for Endpoint.",
    icon: Radio,
    footerLeft: "Endpoint Focus",
    href: "/trainings/defender"
  },
  {
    id: "pam-training",
    title: "PAM Architect",
    description: "Secure privileged access across the enterprise using industry leaders CyberArk and BeyondTrust PAM solutions.",
    icon: Key,
    footerLeft: "Privileged Access",
    href: "/trainings/cyberark-pam"
  },
  {
    id: "epm-training",
    title: "EPM & Least Privilege",
    description: "Endpoint Privilege Management deployment and policy orchestration with CyberArk EPM and BeyondTrust.",
    icon: Activity,
    footerLeft: "Identity & Policy",
    href: "/trainings/cyberark-epm"
  }
];

export default function TrainingsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-28 bg-[#0F172A] relative overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10 animate-in fade-in slide-in-from-top-8 duration-1000">
          <Badge className="bg-[#00CCFF]/10 text-[#00CCFF] border-none px-6 py-2 text-[11px] font-bold uppercase tracking-[0.2em] rounded-full mb-8">
            The Elite Academy
          </Badge>
          <h1 className="font-headline text-5xl md:text-7xl font-bold text-white mb-8 tracking-tighter leading-[1.1]">
            Master Modern <span className="text-[#00CCFF]">Cyber-Defense</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-3xl mx-auto mb-12 font-medium leading-relaxed">
            Industry-standard certifications and high-intensity labs for the next generation of security engineers and identity specialists.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {["SOC Analyst", "SIEM Engineer", "PAM Architect", "EDR Specialist"].map((tag, idx) => (
              <span key={idx} className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase tracking-widest bg-white/5 px-5 py-2 rounded-full border border-white/10">
                <Cpu className="w-3 h-3 text-[#00CCFF]" /> {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,204,255,0.05),transparent)] pointer-events-none" />
      </section>

      {/* Programs Section */}
      <section className="py-32">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8 animate-in fade-in slide-in-from-left-8 duration-1000">
            <div>
              <h2 className="font-headline text-4xl font-bold text-[#0F172A] mb-4">
                Elite Training Tracks
              </h2>
              <div className="w-20 h-1.5 bg-[#00CCFF] rounded-full" />
            </div>
            <p className="text-[#64748B] text-lg font-medium max-w-md">
              Our programs are designed by enterprise practitioners to build real-world operational readiness.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {PROGRAMS.map((program, idx) => (
              <div 
                key={idx} 
                className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-xl shadow-blue-900/5 hover:shadow-2xl hover:border-[#00CCFF]/30 transition-all duration-500 flex flex-col h-full animate-in fade-in slide-in-from-bottom-8 duration-700"
                style={{ animationDelay: `${idx * 150}ms` }}
              >
                <div className="bg-[#E6F7FF] p-5 rounded-2xl w-fit mb-10 transition-transform group-hover:rotate-12">
                  <program.icon className="w-8 h-8 text-[#00CCFF]" />
                </div>
                
                <h3 className="font-headline text-2xl font-bold text-[#0F172A] mb-6">
                  {program.title}
                </h3>
                
                <p className="text-[#64748B] text-base leading-relaxed mb-12 flex-grow font-medium">
                  {program.description}
                </p>
                
                <div className="flex items-center justify-between pt-8 border-t border-slate-100 mt-auto">
                  <span className="text-[#00CCFF] text-[11px] font-bold uppercase tracking-[0.2em]">
                    {program.footerLeft}
                  </span>
                  <Link 
                    href={program.href}
                    className="flex items-center gap-3 text-[#0F172A] font-bold text-[11px] uppercase tracking-widest hover:text-[#00CCFF] transition-all group"
                  >
                    View Modules <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Logo Bar */}
      <section className="bg-slate-50 py-20 border-y border-slate-100 overflow-hidden">
        <div className="container mx-auto px-4 text-center">
          <p className="text-[#64748B] text-[11px] font-bold uppercase tracking-[0.4em] mb-12 opacity-60">
            Certified Training Hub for Enterprise Tools
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40">
            {["IBM QRadar", "Splunk>", "Microsoft Sentinel", "CyberArk", "BeyondTrust"].map((brand, idx) => (
              <span key={idx} className="font-headline font-bold text-slate-700 text-xl md:text-2xl hover:opacity-100 transition-opacity cursor-default">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

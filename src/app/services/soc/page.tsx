'use client';

import Image from "next/image";
import { ShieldCheck, Eye, Zap, Search, Activity, FileText, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export default function SOCServicePage() {
  const capabilities = [
    { 
      title: "24/7 Real-Time Monitoring", 
      desc: "Our global security centers provide round-the-clock surveillance of your digital perimeter.",
      icon: Eye 
    },
    { 
      title: "Advanced Threat Hunting", 
      desc: "Proactive identification of hidden indicators of compromise using elite intelligence feeds.",
      icon: Search 
    },
    { 
      title: "Automated Incident Response", 
      desc: "Lightning-fast containment of threats through orchestrated SOAR playbooks.",
      icon: Zap 
    },
    { 
      title: "Compliance & Reporting", 
      desc: "Executive-level visibility and audit-ready reports for ISO 27001, SOC2, and GDPR.",
      icon: FileText 
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Text on Right */}
      <section className="relative h-[600px] md:h-[750px] flex items-center overflow-hidden">
        <Image 
          src="https://img.freepik.com/premium-photo/computer-programming-coding-ai-artificial-intelligence-nlp-data-development_31965-343142.jpg?w=1480" 
          alt="Advanced Security Operations" 
          fill 
          className="object-cover brightness-[0.4]"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-l from-[#0F172A] via-[#0F172A]/40 to-transparent" />
        
        <div className="container relative z-10 mx-auto px-4 flex justify-end">
          <div className="max-w-2xl text-right animate-in fade-in slide-in-from-right-8 duration-1000">
            <Badge className="bg-[#00CCFF]/10 text-[#00CCFF] border-[#00CCFF]/20 px-4 py-1.5 mb-6 uppercase tracking-widest text-[10px] font-bold">
              Managed Security Operations
            </Badge>
            <h1 className="font-headline text-5xl md:text-7xl font-bold text-white mb-8 leading-[1.05] tracking-tighter">
              24/7 Defensive <br /> <span className="text-[#00CCFF]">Surveillance</span>
            </h1>
            <p className="text-slate-300 text-lg md:text-xl font-medium leading-relaxed mb-10 ml-auto">
              Protect your enterprise with a world-class Managed SOC. We combine elite threat intelligence, high-performance SIEM orchestration, and expert analysts to neutralize threats before they impact your business.
            </p>
            <div className="flex justify-end gap-4">
              <Button size="lg" className="bg-[#00CCFF] hover:bg-[#00B8E6] text-white font-bold h-14 px-10 rounded-xl" asChild>
                <Link href="/contact">Request Security Audit</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="py-32 bg-slate-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-20">
            <h2 className="font-headline text-4xl font-bold text-[#0F172A] mb-4">Elite SOC Capabilities</h2>
            <div className="w-20 h-1.5 bg-[#00CCFF] mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {capabilities.map((cap, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-[#00CCFF]/30 transition-all duration-500 group">
                <div className="bg-[#E6F7FF] p-4 rounded-2xl w-fit mb-6 group-hover:bg-[#00CCFF] transition-colors duration-500">
                  <cap.icon className="w-6 h-6 text-[#00CCFF] group-hover:text-white" />
                </div>
                <h3 className="font-headline text-xl font-bold text-[#0F172A] mb-4">{cap.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed font-medium">
                  {cap.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deep Technical Content */}
      <section className="py-32">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative aspect-square rounded-[3rem] overflow-hidden shadow-3xl order-2 lg:order-1">
              <Image 
                src="https://ramsinfosolutions.com/wp-content/uploads/2025/09/SOC-Analyst-training.jpg" 
                alt="Security Analysts at Work" 
                fill 
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/40 to-transparent" />
            </div>
            
            <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-1000 order-1 lg:order-2">
              <h2 className="font-headline text-4xl md:text-5xl font-bold text-[#0F172A]">Next-Gen <span className="text-[#00CCFF]">XDR</span> Orchestration</h2>
              <p className="text-slate-600 text-lg leading-relaxed font-medium">
                Our SOC is built on the latest Extended Detection and Response (XDR) architectures. We don't just watch logs; we correlate data across endpoints, cloud workloads, and network traffic to identify sophisticated attack patterns.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  "Multi-Cloud Security Posture",
                  "Identity Threat Detection",
                  "Vulnerability Management",
                  "Deception Technology",
                  "Zero Trust Validation",
                  "Threat Intelligence Fusion"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-slate-800 font-bold text-xs uppercase tracking-wider">
                    <CheckCircle2 className="w-5 h-5 text-[#00CCFF]" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Compliance Bar */}
      <section className="bg-[#0F172A] py-20 border-y border-white/5">
        <div className="container mx-auto px-4 text-center">
          <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.4em] mb-12">
            Integrated with Industry Leading Platforms
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {["IBM QRadar", "Microsoft Sentinel", "Splunk ES", "Wazuh", "CrowdStrike"].map((brand, idx) => (
              <span key={idx} className="font-headline font-bold text-white text-xl md:text-2xl">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 text-center bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-[#E6F7FF] p-6 rounded-3xl w-fit mx-auto mb-10">
            <ShieldCheck className="w-12 h-12 text-[#00CCFF] animate-pulse" />
          </div>
          <h2 className="font-headline text-3xl md:text-6xl font-bold text-[#0F172A] mb-8">Ready to Establish Your Secure Perimeter?</h2>
          <p className="text-slate-500 text-lg md:text-xl mb-12 font-medium">Partner with Trinix Global for elite managed detection and incident response.</p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Button className="group relative px-10 py-5 h-16 rounded-xl bg-black text-cyan-400 font-bold tracking-widest uppercase text-sm border border-cyan-500/50 hover:border-cyan-500 transition-all duration-300 ease-in-out hover:text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.25)] hover:shadow-[0_0_35px_rgba(34,211,238,0.45)] active:translate-y-1" asChild>
              <Link href="/contact" className="flex items-center gap-3">
                <svg fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5 transition-transform duration-300 group-hover:scale-125">
                  <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Connect with Analysts
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 transition-all duration-300 group-hover:-rotate-45 group-hover:scale-150">
                  <path d="M12 2v20m0-20L4 12m8-10l8 10" />
                </svg>
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

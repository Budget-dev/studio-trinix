'use client';

import Image from "next/image";
import { 
  ShieldCheck, 
  Users, 
  Target, 
  CreditCard, 
  PlayCircle, 
  FileCode2, 
  Lightbulb, 
  UserPlus,
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useState } from "react";

export default function SOCAnalystPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleApplyNow = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      const phoneNumber = "918001234567";
      const message = "Hello Trinix Global, I want to enroll in the SOC Analyst training program.";
      const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank');
      setIsSubmitting(false);
    }, 4000);
  };

  const features = [
    { title: "Live Interactive Sessions", desc: "Learn directly from expert trainers in engaging, real-time classes.", icon: Users },
    { title: "Expert SOC Trainers", desc: "Industry professionals with 15+ years of real-world cybersecurity experience.", icon: ShieldCheck },
    { title: "Career Counseling", desc: "Strategic guidance to help shape and scale your cybersecurity career path.", icon: Target },
    { title: "Affordable Fees", desc: "Elite quality training made accessible with flexible institutional plans.", icon: CreditCard },
    { title: "Free Demo Class", desc: "Experience our elite pedagogical style before full commitment.", icon: PlayCircle },
    { title: "Hands-On Projects", desc: "Gain functional experience through rigorous practical exercises and labs.", icon: FileCode2 },
    { title: "Practical Focus", desc: "Intense focus on operational readiness over academic theory.", icon: Lightbulb },
    { title: "Interview Prep", desc: "Dedicated executive sessions to ensure success in technical interviews.", icon: UserPlus },
  ];

  const curriculum = [
    { id: "item-1", title: "Introduction to SOC Teams", content: "Understanding the role of a SOC Analyst, team structure, and how security operations fit into the broader organizational framework." },
    { id: "item-2", title: "Advanced Networking", content: "Deep dive into TCP/IP, OSI model, subnetting, routing, and protocol analysis essential for threat detection." },
    { id: "item-3", title: "Core Security Architecture", content: "Core security concepts, CIA triad, access controls, and enterprise security architecture fundamentals." },
    { id: "item-4", title: "Network Defense Systems", content: "Firewalls, IDS/IPS, VPNs, and securing network infrastructure against modern sophisticated threats." },
    { id: "item-5", title: "Cyber Attack Analysis", content: "Forensic analysis of common attack vectors like Malware, Phishing, SQL Injection, and APTs." },
    { id: "item-6", title: "Real Time Operational Work", content: "Simulated SOC environment work, log analysis, incident response workflows, and executive reporting." },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* High-Visibility AI Styles */}
      <style dangerouslySetInnerHTML={{ __html: `
        .ai-wrapper {
          --accent-1: #00CCFF; --light-1: rgba(0, 204, 255, 0.4); --duration: 4s;
          position: relative; display: flex; justify-content: center; height: 140px;
        }
        .ai-btn-core {
          z-index: 10; width: 240px; height: 60px; border-radius: 16px; background: #0f172a; color: #fff; border: 2px solid #1e293b; font-weight: 700; text-transform: uppercase; letter-spacing: 0.2em; cursor: pointer; display: flex; align-items: center; justify-content: center; overflow: hidden;
        }
        .animating .ai-btn-core { border-color: #00CCFF; animation: ai-pulse 4s infinite; }
        .animating .txt-1 { display: none; }
        .animating .txt-2 { display: block; animation: ai-text-pulse 2s infinite; }
        .txt-2 { display: none; }
        @keyframes ai-pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
        @keyframes ai-text-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
      ` }} />

      {/* Hero Section */}
      <section className="relative h-[450px] md:h-[600px] flex items-center justify-center overflow-hidden">
        <Image 
          src="https://ramsinfosolutions.com/wp-content/uploads/2025/09/SOC-Analyst.avif"
          alt="SOC Analyst Training"
          fill
          className="object-cover brightness-[0.3]"
          priority
        />
        <div className="container relative z-10 text-center animate-in fade-in zoom-in-95 duration-1000">
          <h1 className="font-headline text-5xl md:text-8xl font-bold text-white tracking-tighter mb-6">
            SOC <span className="text-[#00CCFF]">ANALYST</span>
          </h1>
          <p className="text-slate-300 font-bold uppercase tracking-[0.4em] text-sm max-w-2xl mx-auto">
            Operational Readiness for the Next-Gen Defender
          </p>
        </div>
      </section>

      {/* Details Section */}
      <section className="py-32 bg-slate-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="animate-in fade-in slide-in-from-left-12 duration-1000">
              <h2 className="font-headline text-4xl font-bold text-[#0F172A] mb-10">
                Program Specifications
              </h2>
              <div className="bg-[#0F172A] rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/5">
                <Table>
                  <TableHeader className="bg-[#003366]">
                    <TableRow className="border-none hover:bg-transparent">
                      <TableHead className="text-white font-bold uppercase tracking-widest text-[11px] h-16 px-8">Category</TableHead>
                      <TableHead className="text-white font-bold uppercase tracking-widest text-[11px] h-16 px-8">Information</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { k: "Batch Date", v: "September 20th, 2025" },
                      { k: "Training Mode", v: "Elite Hybrid (Online/Offline)" },
                      { k: "Duration", v: "60 Days High Intensity" },
                      { k: "Certification", v: "Trinix Certified SOC Analyst" }
                    ].map((row, i) => (
                      <TableRow key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <TableCell className="text-slate-400 font-medium text-base py-6 px-8">{row.k}</TableCell>
                        <TableCell className="text-[#00CCFF] font-bold text-base py-6 px-8">{row.v}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-[3rem] overflow-hidden shadow-3xl animate-in fade-in slide-in-from-right-12 duration-1000">
              <Image 
                src="https://ramsinfosolutions.com/wp-content/uploads/2025/09/SOC-Analyst-training.jpg"
                alt="SOC Training Session"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/60 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-32 bg-[#0F172A] text-white relative overflow-hidden">
        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <div className="text-center mb-24 animate-in fade-in slide-in-from-top-8 duration-700">
            <h2 className="font-headline text-4xl md:text-5xl font-bold mb-6">Elite Academy Features</h2>
            <div className="w-24 h-1.5 bg-[#00CCFF] mx-auto rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
            {features.map((feature, idx) => (
              <div key={idx} className="flex gap-8 group animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: `${idx * 100}ms` }}>
                <div className="bg-[#00CCFF]/10 p-5 rounded-[1.5rem] shrink-0 h-fit group-hover:bg-[#00CCFF] transition-all duration-500 group-hover:rotate-12">
                  <feature.icon className="w-8 h-8 text-[#00CCFF] group-hover:text-white" />
                </div>
                <div className="pt-2">
                  <h3 className="font-headline font-bold text-2xl mb-3 group-hover:text-[#00CCFF] transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-slate-400 text-base leading-relaxed font-medium">
                    {feature.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#00CCFF]/5 rounded-full blur-[120px]" />
      </section>

      {/* Curriculum Section */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-headline text-4xl font-bold text-[#0F172A] text-center mb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
            Management Curriculum
          </h2>
          <Accordion type="single" collapsible className="space-y-6">
            {curriculum.map((item, idx) => (
              <AccordionItem key={item.id} value={item.id} className="bg-slate-50 rounded-[2rem] border-none px-10 py-4 shadow-sm hover:shadow-md transition-all animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: `${idx * 100}ms` }}>
                <AccordionTrigger className="font-headline font-bold text-[#0F172A] hover:no-underline text-xl text-left">
                  {item.title}
                </AccordionTrigger>
                <AccordionContent className="text-[#64748B] text-lg leading-relaxed pb-8 pt-2 font-medium">
                  {item.content}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA Footer Section */}
      <section className="bg-[#0F172A] py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="font-headline text-4xl md:text-6xl font-bold text-white mb-10 animate-in fade-in slide-in-from-top-8 duration-1000">
            Secure Your Operational <span className="text-[#00CCFF]">Future</span>
          </h2>
          <div className={`ai-wrapper ${isSubmitting ? 'animating' : ''}`}>
            <button onClick={handleApplyNow} className="ai-btn-core" disabled={isSubmitting}>
              <span className="txt-1">Enroll Now</span>
              <span className="txt-2">Establishing...</span>
            </button>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#00CCFF]/5 to-transparent" />
      </section>
    </div>
  );
}

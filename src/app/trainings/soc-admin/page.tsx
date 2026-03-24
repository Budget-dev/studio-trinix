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
  ArrowRight,
  Briefcase,
  BarChart3,
  Globe,
  Loader2,
  Zap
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

export default function SOCAdminPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleApplyNow = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      const phoneNumber = "918001234567";
      const message = "Hello Trinix Global, I am interested in the SOC Administration training program.";
      const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank');
      setIsSubmitting(false);
    }, 2500);
  };

  const curriculum = [
    { id: "item-1", title: "Module 1: SOC Governance & Strategic Design", content: "Learn to build a SOC from the ground up. Define the mission, vision, and scope. Understand how to align security operations with business objectives and international standards like ISO 27001 and SOC2." },
    { id: "item-2", title: "Module 2: Policy & SOP Development", content: "Master the art of technical writing for security. Develop robust Standard Operating Procedures (SOPs), incident response playbooks, and internal security policies that ensure consistent operation across Tiers 1, 2, and 3." },
    { id: "item-3", title: "Module 3: Security Stack Orchestration", content: "Advanced tool management. Learn how to manage the lifecycle of SIEM, EDR, NDR, and PAM solutions. Focus on integration, health monitoring, and ensuring maximum ROI from high-cost security investments." },
    { id: "item-4", title: "Module 4: Performance Metrics & KPI Mastery", content: "What gets measured gets managed. Deep dive into critical SOC metrics: Mean Time to Detect (MTTD), Mean Time to Respond (MTTR), false positive ratios, and analyst workload balancing." },
    { id: "item-5", title: "Module 5: Talent Management & Leadership", content: "Strategies for hiring, training, and retaining high-performance security talent. Learn how to build a culture of continuous improvement and manage analyst burnout in high-pressure 24/7 environments." },
    { id: "item-6", title: "Module 6: Budgeting & Resource Allocation", content: "The business of security. Learn how to draft budgets for licensing, infrastructure, and staffing. Master the skill of communicating technical risks to executive leadership (C-Suite) to secure funding." },
  ];

  const features = [
    { title: "Executive Mentorship", desc: "Get direct access to active SOC Managers and CISOs who share their experience in managing multi-national security operations.", icon: Briefcase },
    { title: "Governance Focus", desc: "We move beyond technical clicks to focus on the 'How' and 'Why' of strategic security management and compliance.", icon: Globe },
    { title: "MTTR Optimization", desc: "Learn proven frameworks to reduce response times and increase the efficiency of your global security team.", icon: BarChart3 },
    { title: "Strategic Roadmap", desc: "Build a real-world SOC transition plan as part of your final project, ready to be presented to high-level stakeholders.", icon: Lightbulb },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[450px] md:h-[650px] flex items-center justify-center overflow-hidden">
        <Image 
          src="https://ramsinfosolutions.com/wp-content/uploads/2025/09/SOC-Analyst.avif"
          alt="SOC Administration Training"
          fill
          className="object-cover brightness-[0.3]"
          priority
        />
        <div className="container relative z-10 text-center animate-in fade-in zoom-in-95 duration-1000">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00CCFF]/10 border border-[#00CCFF]/20 text-[10px] font-bold text-[#00CCFF] uppercase tracking-[0.2em] mb-8">
            <ShieldCheck className="w-3 h-3" /> Executive Leadership Track
          </div>
          <h1 className="font-headline text-5xl md:text-8xl font-bold text-white tracking-tighter mb-6 leading-none">
            SOC <span className="text-[#00CCFF]">ADMIN</span>
          </h1>
          <p className="text-slate-300 font-bold uppercase tracking-[0.4em] text-xs md:text-sm max-w-2xl mx-auto leading-relaxed">
            Strategic Management for Enterprise Security Operations
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-[#0F172A] leading-tight">
                Master the Art of <span className="text-[#00CCFF]">Security Leadership</span>
              </h2>
              <p className="text-[#64748B] text-lg leading-relaxed font-medium">
                Our SOC Administration program is designed for senior professionals looking to step into leadership roles. It goes beyond technical monitoring to focus on the governance, orchestration, and business management required to run a world-class SOC.
              </p>
              <div className="flex flex-col gap-4">
                {[
                  "Design Multi-Tier SOC Architectures",
                  "Manage Large-Scale Security Budgets",
                  "Implement Global Compliance Frameworks",
                  "Optimize Team Productivity and MTTD"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-[#0F172A] font-bold text-sm">
                    <div className="bg-[#00CCFF]/10 p-1 rounded-full">
                      <CheckCircle2 className="w-4 h-4 text-[#00CCFF]" />
                    </div>
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-[#0F172A] rounded-[2.5rem] p-8 md:p-12 shadow-2xl border border-white/5 relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="font-headline text-white text-2xl font-bold mb-8">Executive Specs</h3>
                <Table>
                  <TableBody>
                    {[
                      { k: "Batch Date", v: "October 5th, 2025" },
                      { k: "Training Mode", v: "Elite Hybrid (Online/Offline)" },
                      { k: "Duration", v: "45 Days Intense" },
                      { k: "Focus", v: "Governance & Strategy" },
                      { k: "Certification", v: "Trinix Certified SOC Lead" }
                    ].map((row, i) => (
                      <TableRow key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <TableCell className="text-slate-400 font-medium text-sm py-5 px-0">{row.k}</TableCell>
                        <TableCell className="text-[#00CCFF] font-bold text-sm py-5 px-0 text-right">{row.v}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#00CCFF]/5 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-20">
            <h2 className="font-headline text-3xl md:text-5xl font-bold text-[#0F172A] mb-6">Built for Future C-Suite Leaders</h2>
            <div className="w-24 h-1.5 bg-[#00CCFF] mx-auto rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-xl hover:border-[#00CCFF]/30 transition-all duration-500 group flex flex-col items-center text-center">
                <div className="bg-[#E6F7FF] p-5 rounded-2xl mb-8 group-hover:bg-[#00CCFF] transition-colors duration-500">
                  <feature.icon className="w-8 h-8 text-[#00CCFF] group-hover:text-white" />
                </div>
                <h3 className="font-headline text-xl font-bold text-[#0F172A] mb-4">{feature.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed font-medium">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Syllabus */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-[#0F172A] text-center mb-16">The Strategic Management Syllabus</h2>
          <Accordion type="single" collapsible className="space-y-6">
            {curriculum.map((item, idx) => (
              <AccordionItem key={item.id} value={item.id} className="bg-slate-50 rounded-[2rem] border-none px-8 md:px-12 py-4 shadow-sm hover:shadow-md transition-all">
                <AccordionTrigger className="font-headline font-bold text-[#0F172A] hover:no-underline text-lg md:text-xl text-left">
                  {item.title}
                </AccordionTrigger>
                <AccordionContent className="text-[#64748B] text-base md:text-lg leading-relaxed pb-8 pt-2 font-medium">
                  {item.content}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#0F172A] py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="font-headline text-4xl md:text-6xl font-bold text-white mb-6">Secure Your Operational Future</h2>
          <p className="text-slate-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-medium">Elevate your career from analyst to administrator. Master the business of security.</p>
          
          <div className="flex justify-center">
            <button 
              onClick={handleApplyNow}
              disabled={isSubmitting}
              className="group relative px-12 py-6 rounded-2xl bg-black text-cyan-400 font-bold tracking-widest uppercase text-sm border border-cyan-500/50 hover:border-cyan-500 transition-all duration-300 ease-in-out hover:text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.25)] hover:shadow-[0_0_35px_rgba(34,211,238,0.45)] active:translate-y-1 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
            >
              <span className="flex items-center gap-3 relative z-10">
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    ESTABLISHING...
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5 transition-transform duration-300 group-hover:scale-125" />
                    Enroll in Management
                    <ArrowRight className="w-5 h-5 transition-all duration-300 group-hover:translate-x-2" />
                  </>
                )}
              </span>
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-cyan-600/25 to-blue-600/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl rounded-md" />
              <div className="absolute -inset-1 -z-10 bg-gradient-to-r from-cyan-600 to-blue-600 opacity-20 group-hover:opacity-30 blur-xl rounded-md transition-all duration-300 group-hover:blur-2xl" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

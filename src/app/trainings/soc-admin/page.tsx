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

export default function SOCAdminPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleApplyNow = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      const phoneNumber = "918001234567";
      const message = "Hello Trinix Global, I am interested in the SOC Administration training program. Please provide more details.";
      const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank');
      setIsSubmitting(false);
    }, 4000);
  };

  const features = [
    { title: "Governance & Frameworks", desc: "Master SOC management frameworks and standard operating procedures (SOPs).", icon: Users },
    { title: "Expert SOC Managers", desc: "Learn from industry leads with experience in setting up global SOC environments.", icon: ShieldCheck },
    { title: "Tool Orchestration", desc: "Deep dive into how to manage and integrate various security stacks effectively.", icon: Target },
    { title: "Certification Prep", desc: "Get ready for global certifications like CISM or CISSP-ISSMP.", icon: CreditCard },
    { title: "Management Dashboards", desc: "Build KPIs and reporting metrics that matter to stakeholders.", icon: PlayCircle },
    { title: "Incident Lifecycle", desc: "Master the full lifecycle from detection to post-incident review.", icon: FileCode2 },
    { title: "Strategy & Planning", desc: "Learn to build a SOC roadmap that aligns with business goals.", icon: Lightbulb },
    { title: "Executive Reporting", desc: "Learn to communicate technical risks to non-technical leadership.", icon: UserPlus },
  ];

  const curriculum = [
    { id: "item-1", title: "SOC Governance and Strategy", content: "Defining the mission, building the team structure, and creating a long-term roadmap for security operations." },
    { id: "item-2", title: "Policy and SOP Development", content: "Creating robust standard operating procedures, playbooks, and incident response policies." },
    { id: "item-3", title: "Tool Deployment and Maintenance", content: "Managing the health of SIEM, EDR, and PAM tools across the enterprise." },
    { id: "item-4", title: "Metric and KPI Management", content: "Defining success through mean-time-to-detect (MTTD) and mean-time-to-respond (MTTR) metrics." },
    { id: "item-5", title: "Team Leadership and Hiring", content: "Best practices for building a diverse, high-performance security team and managing talent retention." },
    { id: "item-6", title: "Budgeting and Resource Allocation", content: "Navigating the financial aspects of running a 24/7 security operation." },
  ];

  const jobRoles = [
    "SOC Manager",
    "Security Operations Lead",
    "Security Architect",
    "Compliance Manager",
    "Risk & Governance Officer",
    "Cyber Security Strategist",
    "Incident Commander",
    "Security Consultant"
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Styles for the AI Button */}
      <style dangerouslySetInnerHTML={{ __html: `
        .ai-wrapper {
          --accent-1: #00CCFF; --accent-2: #00CCFF; --accent-3: #00CCFF; --accent-4: rgba(0, 204, 255, 0.4);
          --light-1: rgba(0, 204, 255, 0.4); --light-2: rgba(0, 204, 255, 0.2);
          --duration: 4s; --transition: 0.5s;
          position: relative; display: flex; justify-content: center; align-items: center; width: 100%; height: 140px;
        }
        .ai-light-1, .ai-light-2 {
          pointer-events: none; position: absolute; top: -30px; left: -40px; width: 120px; height: 80px; border-radius: 50%; background-color: var(--light-1); filter: blur(30px); z-index: 1; transition: opacity var(--transition) ease, transform var(--transition) ease; opacity: 0.5;
        }
        .ai-light-2 { top: auto; bottom: -30px; left: auto; right: -30px; width: 100px; height: 50px; background-color: var(--light-2); opacity: 0.35; }
        .ai-bg { position: absolute; z-index: 0; fill: none; transition: filter var(--transition) ease; }
        .ai-line-bg { stroke: rgba(0, 204, 255, 0.1); stroke-width: 0.75; }
        .ai-line { stroke: none; stroke-width: 0; stroke-dasharray: 20 60; transition: stroke var(--transition) ease-in-out; }
        .ai-dot { fill: #94a3b8; opacity: 0.4; transition: fill var(--transition) ease; }
        .ai-btn-core {
          position: relative; z-index: 10; width: 220px; height: 56px; border-radius: 14px; background-color: #0f172a; color: #fff; border: 2px solid #1e293b; font-size: 14px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.15em; cursor: pointer; transition: all var(--transition) ease; box-shadow: 0 10px 40px -15px var(--light-1); display: flex; align-items: center; justify-content: center; overflow: hidden;
        }
        .ai-btn-core:hover { transform: scale(1.05); border-color: var(--accent-1); }
        .ai-btn-core .txt-1 { position: absolute; opacity: 1; transition: opacity 0.4s ease; }
        .ai-btn-core .txt-2 { position: absolute; opacity: 0; transition: opacity 0.4s ease; }
        .animating .ai-btn-core { border-color: var(--accent-1); animation: ai-pulse var(--duration) ease-in-out infinite; }
        .animating .txt-1 { opacity: 0; }
        .animating .txt-2 { opacity: 1; animation: ai-pulse-text var(--duration) ease-in-out infinite; }
        .animating .ai-dot { animation: ai-dot-opac calc(var(--duration) * 0.5) linear infinite; fill: var(--accent-1); opacity: 1; }
        .animating .ai-line { animation: ai-dash var(--duration) ease-out infinite; stroke-width: 1.5; }
        .animating .ai-bg { filter: drop-shadow(0px 0px 8px var(--accent-1)); }
        @keyframes ai-pulse-text { 0%, 100% { text-shadow: 0 0 2px rgba(0,0,0,0); } 50% { text-shadow: 0 0 20px var(--accent-1); } }
        @keyframes ai-dot-opac { 0%, 100% { opacity: 0.2; } 20% { opacity: 1; } }
        @keyframes ai-pulse { 0%, 100% { box-shadow: 0 0 20px var(--light-2); border-color: #1e293b; } 50% { box-shadow: 0 0 60px 5px var(--light-1); border-color: var(--accent-1); } }
        @keyframes ai-dash { 0% { stroke-dashoffset: 0; stroke: var(--accent-4); } 50% { stroke-dashoffset: 100; stroke: var(--accent-1); } 100% { stroke-dashoffset: 200; stroke: var(--accent-4); } }
      ` }} />

      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <Image 
          src="https://ramsinfosolutions.com/wp-content/uploads/2025/09/SOC-Analyst.avif"
          alt="SOC Administration Training"
          fill
          className="object-cover brightness-[0.4]"
          priority
        />
        <div className="container relative z-10 text-center">
          <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
            SOC Administration
          </h1>
        </div>
      </section>

      {/* Details Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="font-headline text-3xl font-bold text-[#0F172A] mb-12 text-left">
            SOC Admin Training Details [Executive Level]
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="bg-[#0F172A] rounded-2xl overflow-hidden shadow-2xl border border-white/5">
              <Table>
                <TableHeader className="bg-[#003366]">
                  <TableRow className="hover:bg-transparent border-none">
                    <TableHead className="text-white font-bold uppercase tracking-wider text-[11px] h-14">Category</TableHead>
                    <TableHead className="text-white font-bold uppercase tracking-wider text-[11px] h-14">Information</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow className="border-b border-white/5 hover:bg-white/5">
                    <TableCell className="text-slate-300 font-medium text-sm py-5">Next Batch</TableCell>
                    <TableCell className="text-[#00CCFF] font-bold text-sm py-5">October 5th, 2025</TableCell>
                  </TableRow>
                  <TableRow className="border-b border-white/5 hover:bg-white/5">
                    <TableCell className="text-slate-300 font-medium text-sm py-5">Format</TableCell>
                    <TableCell className="text-[#00CCFF] font-bold text-sm py-5">Hybrid (Online & Noida Hub)</TableCell>
                  </TableRow>
                  <TableRow className="border-b border-white/5 hover:bg-white/5">
                    <TableCell className="text-slate-300 font-medium text-sm py-5">Duration</TableCell>
                    <TableCell className="text-[#00CCFF] font-bold text-sm py-5">45 Days Intense</TableCell>
                  </TableRow>
                  <TableRow className="hover:bg-white/5 border-none">
                    <TableCell className="text-slate-300 font-medium text-sm py-5">Certification</TableCell>
                    <TableCell className="text-[#00CCFF] font-bold text-sm py-5">Trinix Certified SOC Lead</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden">
              <Image 
                src="https://ramsinfosolutions.com/wp-content/uploads/2025/09/SOC-Analyst-training.jpg"
                alt="SOC Administration Session"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-headline text-3xl font-bold text-[#0F172A] text-center mb-16">
            Management Curriculum
          </h2>
          <Accordion type="single" collapsible className="space-y-4">
            {curriculum.map((item) => (
              <AccordionItem key={item.id} value={item.id} className="bg-white rounded-xl border px-6 py-1 shadow-sm">
                <AccordionTrigger className="font-headline font-bold text-[#0F172A] text-lg">
                  {item.title}
                </AccordionTrigger>
                <AccordionContent className="text-[#64748B] text-sm leading-relaxed pb-6">
                  {item.content}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA Footer Section */}
      <section className="bg-[#0F172A] py-16 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col items-center text-center gap-8 max-w-4xl mx-auto">
            <div>
              <h2 className="font-headline text-3xl md:text-5xl font-bold text-white mb-6">
                Advance to Security Leadership
              </h2>
              <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto">
                Step beyond technical operations and master the strategic management of a world-class Security Operations Center.
              </p>
            </div>
            
            <div className={`ai-wrapper ${isSubmitting ? 'animating' : ''}`}>
              <div className="ai-light-1" />
              <div className="ai-light-2" />
              <button onClick={handleApplyNow} className="ai-btn-core" disabled={isSubmitting}>
                <span className="txt-1">Establish Link</span>
                <span className="txt-2">Thinking...</span>
              </button>
              <svg className="ai-bg" xmlns="http://www.w3.org/2000/svg" viewBox="70 70 160 160" width={320} height={320}>
                <line className="ai-line-bg" x1={150} y1="143.58" x2={150} y2="97.31" /><line className="ai-line" x1={150} y1="143.58" x2={150} y2="97.31" />
                <line className="ai-line-bg" x1="176.04" y1={150} x2="217.32" y2={150} /><line className="ai-line" x1="176.04" y1={150} x2="217.32" y2={150} />
                <line className="ai-line-bg" x1="123.96" y1={150} x2="82.68" y2={150} /><line className="ai-line" x1="123.96" y1={150} x2="82.68" y2={150} />
                <circle className="ai-dot" cx={150} cy="96.13" r="1.5" /><circle className="ai-dot" cx="218.49" cy={150} r="1.5" /><circle className="ai-dot" cx="81.51" cy={150} r="1.5" />
              </svg>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

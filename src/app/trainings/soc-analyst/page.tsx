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
  Monitor,
  Activity,
  Zap,
  Loader2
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
    }, 2500);
  };

  const curriculum = [
    { id: "item-1", title: "Module 1: SOC Fundamentals & Team Dynamics", content: "Introduction to Security Operations Centers. Understand Tier 1, 2, and 3 roles, shift handovers, and how a modern SOC integrates with the rest of the IT organization. Learn about the 'Blue Team' mindset and defensive strategies." },
    { id: "item-2", title: "Module 2: Advanced Networking for Defenders", content: "Deep dive into the OSI model, TCP/IP stack, and packet-level analysis. Master tools like Wireshark to identify anomalous traffic, understand DNS security, and analyze HTTP/HTTPS protocols for hidden threats." },
    { id: "item-3", title: "Module 3: Core Security Architecture & CIA", content: "Master the foundational pillars of information security: Confidentiality, Integrity, and Availability. Study enterprise security architecture, defense-in-depth, and zero-trust principles applied in a production environment." },
    { id: "item-4", title: "Module 4: Network Defense & IDS/IPS Systems", content: "Hands-on with Firewalls, Intrusion Detection Systems (IDS), and Intrusion Prevention Systems (IPS). Learn to write custom Snort rules and configure VPNs for secure remote access." },
    { id: "item-5", title: "Module 5: Cyber Attack Vectors & Kill Chain", content: "Comprehensive analysis of common threats: Malware, Ransomware, Phishing, SQL Injection, and Cross-Site Scripting (XSS). Study the MITRE ATT&CK framework and the Lockheed Martin Cyber Kill Chain." },
    { id: "item-6", title: "Module 6: Incident Response & Operational Workflows", content: "Simulated real-world SOC environment. Work through the full incident response lifecycle: Detection, Containment, Eradication, Recovery, and Post-Incident Review. Learn to draft executive summaries and technical reports." },
  ];

  const features = [
    { title: "80% Practical Focus", desc: "Spend most of your time in our live virtual labs, simulating real-world security breaches and response scenarios.", icon: Activity },
    { title: "Expert SOC Trainers", desc: "Learn from instructors who have spent over 15 years protecting global enterprises from advanced persistent threats (APTs).", icon: ShieldCheck },
    { title: "Career Pathing", desc: "Get one-on-one counseling to map out your journey from a junior analyst to a security architect or SOC manager.", icon: Target },
    { title: "Interview Simulation", desc: "Access a question bank of over 500 technical interview questions and participate in mock interviews with industry leads.", icon: UserPlus },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[450px] md:h-[650px] flex items-center justify-center overflow-hidden">
        <Image 
          src="https://ramsinfosolutions.com/wp-content/uploads/2025/09/SOC-Analyst.avif"
          alt="SOC Analyst Training"
          fill
          className="object-cover brightness-[0.3]"
          priority
        />
        <div className="container relative z-10 text-center animate-in fade-in zoom-in-95 duration-1000">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00CCFF]/10 border border-[#00CCFF]/20 text-[10px] font-bold text-[#00CCFF] uppercase tracking-[0.2em] mb-8">
            <Monitor className="w-3 h-3" /> Professional Certification Track
          </div>
          <h1 className="font-headline text-5xl md:text-8xl font-bold text-white tracking-tighter mb-6 leading-none">
            SOC <span className="text-[#00CCFF]">ANALYST</span>
          </h1>
          <p className="text-slate-300 font-bold uppercase tracking-[0.4em] text-xs md:text-sm max-w-2xl mx-auto leading-relaxed">
            From Zero to Operational Readiness in 60 Days
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-[#0F172A] leading-tight">
                Become the First Line of <span className="text-[#00CCFF]">Digital Defense</span>
              </h2>
              <p className="text-[#64748B] text-lg leading-relaxed font-medium">
                In today's threat landscape, a SOC Analyst is the most critical role in any security organization. Our program is designed to transform beginners into highly skilled defenders capable of monitoring, detecting, and responding to complex cyber attacks in real-time.
              </p>
              <div className="flex flex-col gap-4">
                {[
                  "Master Enterprise SIEM Tools",
                  "Understand Packet-Level Networking",
                  "Analyze Sophisticated Malware Behaviors",
                  "Build Incident Response Playbooks"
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
                <h3 className="font-headline text-white text-2xl font-bold mb-8">Program Specs</h3>
                <Table>
                  <TableBody>
                    {[
                      { k: "Batch Date", v: "September 20th, 2025" },
                      { k: "Training Mode", v: "Elite Hybrid (Online/Offline)" },
                      { k: "Duration", v: "60 Days High Intensity" },
                      { k: "Lab Access", v: "24/7 Virtual Research Lab" },
                      { k: "Certification", v: "Trinix Certified SOC Analyst" }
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
            <h2 className="font-headline text-3xl md:text-5xl font-bold text-[#0F172A] mb-6">Why Students Choose Trinix</h2>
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

      {/* Curriculum */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-[#0F172A] text-center mb-16">The Mastery Path Syllabus</h2>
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

      {/* Final CTA */}
      <section className="bg-[#0F172A] py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="font-headline text-4xl md:text-6xl font-bold text-white mb-6">Launch Your Career in Defense</h2>
          <p className="text-slate-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-medium">Limited spots available for the September cohort. Join the next generation of cybersecurity warriors.</p>
          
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
                    Secure Your Spot
                    <ArrowRight className="w-5 h-5 transition-all duration-300 group-hover:translate-x-2" />
                  </>
                )}
              </span>
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-cyan-600/25 to-blue-600/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl rounded-md" />
              <div className="absolute -inset-1 -z-10 bg-gradient-to-r from-cyan-600 to-blue-600 opacity-20 group-hover:opacity-30 blur-xl rounded-md transition-all duration-300 group-hover:blur-2xl" />
            </button>
          </div>
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,204,255,0.05),transparent)] pointer-events-none" />
      </section>
    </div>
  );
}

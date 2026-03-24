'use client';

import Image from "next/image";
import { 
  ShieldCheck, 
  Target, 
  CheckCircle2,
  ArrowRight,
  Activity,
  Cpu,
  Loader2,
  Zap,
  Globe,
  Monitor,
  Search,
  Radio
} from "lucide-react";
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

export default function DefenderPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleApplyNow = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      const phoneNumber = "918001234567";
      const message = "Hello Trinix Global, I am interested in the Microsoft Defender for Endpoint (EDR) training.";
      const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank');
      setIsSubmitting(false);
    }, 2500);
  };

  const curriculum = [
    { id: "item-1", title: "Module 1: Defender Architecture & Fleet Onboarding", content: "Understanding the move from traditional AV to Next-Gen Protection. Learn to onboard Windows, MacOS, Linux, and Android devices using Microsoft Intune, Group Policy, and specialized onboarding scripts for server workloads." },
    { id: "item-2", title: "Module 2: Mastering KQL for Endpoint Hunting", content: "The heart of XDR. Learn to write Kusto Query Language (KQL) to proactively search for indicators of compromise (IoCs) across your entire fleet. Master the 'DeviceProcessEvents' and 'DeviceNetworkEvents' tables." },
    { id: "item-3", title: "Module 3: Threat & Vulnerability Management (TVM)", content: "Beyond basic scanning. Learn to use the Defender security score to identify and remediate endpoint vulnerabilities in real-time. Master the 'Security Recommendations' and 'Weaknesses' dashboards." },
    { id: "item-4", title: "Module 4: Attack Surface Reduction (ASR) Rules", content: "Hardening the endpoint. Learn to configure professional ASR rules to block malicious behavior from Office macros, script-based attacks, and unauthorized processes. Practice 'Audit' vs 'Block' modes." },
    { id: "item-5", title: "Module 5: Incident Investigation & Timeline Analysis", content: "The analyst workflow. Learn to conduct professional investigations using the Defender timeline. Practice file collection, process tree analysis, and automated remediation actions (Isolate device, restrict execution)." },
    { id: "item-6", title: "Module 6: Defender for Cloud & Server Protection", content: "Securing the modern data center. Learn to deploy Defender for Server and Defender for Containers. Master the integration with Azure Arc for hybrid-cloud visibility." },
  ];

  const features = [
    { title: "Live Hunting Lab", desc: "Get hands-on with a live enterprise fleet where you will hunt for active malware using professional KQL queries.", icon: Search },
    { title: "KQL Mastery", desc: "Dedicated sessions focusing exclusively on Kusto Query Language, the most valuable skill in the modern Microsoft security ecosystem.", icon: Radio },
    { title: "ASR Hardening", desc: "Learn the secrets of 'Attack Surface Reduction'—stopping the threat before it even executes on the user's desktop.", icon: ShieldCheck },
    { title: "Enterprise Ready", desc: "Our curriculum is designed by professionals who manage 50,000+ endpoints for Fortune 500 companies.", icon: Globe },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[450px] md:h-[650px] flex items-center justify-center overflow-hidden">
        <Image 
          src="https://ramsinfosolutions.com/wp-content/uploads/2025/09/SOC-Analyst.avif"
          alt="Microsoft Defender for Endpoint"
          fill
          className="object-cover brightness-[0.3]"
          priority
        />
        <div className="container relative z-10 text-center animate-in fade-in zoom-in-95 duration-1000">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00CCFF]/10 border border-[#00CCFF]/20 text-[10px] font-bold text-[#00CCFF] uppercase tracking-[0.2em] mb-8">
            <Radio className="w-3 h-3" /> Endpoint Defense Track
          </div>
          <h1 className="font-headline text-5xl md:text-8xl font-bold text-white tracking-tighter mb-6 leading-none">
            MS <span className="text-[#00CCFF]">DEFENDER</span>
          </h1>
          <p className="text-slate-300 font-bold uppercase tracking-[0.4em] text-xs md:text-sm max-w-2xl mx-auto leading-relaxed">
            Advanced Endpoint Detection & Response (EDR) Mastery
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-[#0F172A] leading-tight">
                Stop Advanced Threats at the <span className="text-[#00CCFF]">Endpoint</span>
              </h2>
              <p className="text-[#64748B] text-lg leading-relaxed font-medium">
                Microsoft Defender for Endpoint is more than just an antivirus—it's a comprehensive EDR/XDR platform. Our program is designed to turn you into an Endpoint Security Specialist capable of hunting for threats across massive enterprise fleets using KQL.
              </p>
              <div className="flex flex-col gap-4">
                {[
                  "Master Kusto Query Language (KQL)",
                  "Onboard Multi-OS Enterprise Fleets",
                  "Configure Attack Surface Reduction",
                  "Automate Endpoint Remediation"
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
                      { k: "Technology", v: "Microsoft Defender / EDR" },
                      { k: "Format", v: "Enterprise-Scale Labs" },
                      { k: "Next Batch", v: "October 10th, 2025" },
                      { k: "Labs", v: "100-Device Live Fleet" },
                      { k: "Certification", v: "Trinix Defender Expert" }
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

      {/* Features */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-20">
            <h2 className="font-headline text-3xl md:text-5xl font-bold text-[#0F172A] mb-6">Endpoint Excellence</h2>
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
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-[#0F172A] text-center mb-16">The Mastery Syllabus</h2>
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

      {/* CTA Footer Section */}
      <section className="bg-[#0F172A] py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="font-headline text-4xl md:text-6xl font-bold text-white mb-6">Master the Modern Fleet</h2>
          <p className="text-slate-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-medium">Become the Defender specialist that the industry is looking for.</p>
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
                    SEARCHING...
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5 transition-transform duration-300 group-hover:scale-125" />
                    Apply for Cohort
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

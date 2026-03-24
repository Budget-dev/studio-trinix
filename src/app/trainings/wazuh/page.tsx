'use client';

import Image from "next/image";
import { 
  ShieldCheck, 
  Target, 
  CheckCircle2,
  ArrowRight,
  Database,
  Search,
  Activity,
  Cpu,
  Loader2,
  Zap,
  Code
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

export default function WazuhPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleApplyNow = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      const phoneNumber = "918001234567";
      const message = "Hello Trinix Global, I am interested in the Wazuh Open Source SIEM training.";
      const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank');
      setIsSubmitting(false);
    }, 2500);
  };

  const curriculum = [
    { id: "item-1", title: "Module 1: Open Source XDR Architecture", content: "Understanding the Wazuh Manager, Indexer, and Dashboard stack. Learn how Wazuh evolved from OSSEC to a full-scale XDR platform. Study the data flow from endpoint agents to the centralized manager." },
    { id: "item-2", title: "Module 2: Agent Deployment & Management", content: "Master the art of endpoint monitoring. Learn to deploy agents across Windows, Linux, MacOS, and Cloud environments using automated scripts. Focus on agent authentication, security keys, and health monitoring." },
    { id: "item-3", title: "Module 3: Rule & Decoder Engineering", content: "The brain of Wazuh. Learn to build custom XML decoders to parse non-standard logs and write custom detection rules. Master rule hierarchies, levels, and grouping for prioritized alerting." },
    { id: "item-4", title: "Module 4: Compliance Mapping & FIM", content: "Beyond basic alerts. Learn to map Wazuh detections to global compliance frameworks: PCI-DSS, GDPR, HIPAA, and NIST. Master File Integrity Monitoring (FIM) to track unauthorized changes to critical system files." },
    { id: "item-5", title: "Module 5: Active Response & Vulnerability Detection", content: "Proactive defense. Learn to configure Wazuh's Active Response to automatically block malicious IPs, kill rogue processes, or isolate endpoints. Master the vulnerability detection engine to identify outdated software." },
    { id: "item-6", title: "Module 6: API Integration & Custom Dashboarding", content: "Extending Wazuh. Learn to use the Wazuh API for automated management. Build professional security dashboards that visualize global threat patterns and compliance status." },
  ];

  const features = [
    { title: "Open Source Freedom", desc: "Learn to build enterprise-grade security without the multi-million dollar license fees of commercial SIEMs.", icon: Code },
    { title: "Rule Engineering", desc: "Dedicated sessions on writing custom XML decoders and rules, a critical skill for specialized application monitoring.", icon: FileCode2 },
    { title: "XDR Sandbox", desc: "Access a live lab environment with multiple agents across different operating systems to practice real-time defense.", icon: Cpu },
    { title: "Active Defense", desc: "Master the art of 'Active Response'—automatically neutralizing threats the moment they are detected on the network.", icon: Zap },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[450px] md:h-[650px] flex items-center justify-center overflow-hidden">
        <Image 
          src="https://ramsinfosolutions.com/wp-content/uploads/2025/09/SOC-Analyst.avif"
          alt="Wazuh Open Source SIEM"
          fill
          className="object-cover brightness-[0.3]"
          priority
        />
        <div className="container relative z-10 text-center animate-in fade-in zoom-in-95 duration-1000">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00CCFF]/10 border border-[#00CCFF]/20 text-[10px] font-bold text-[#00CCFF] uppercase tracking-[0.2em] mb-8">
            <Code className="w-3 h-3" /> Open Source Security Track
          </div>
          <h1 className="font-headline text-5xl md:text-8xl font-bold text-white tracking-tighter mb-6 leading-none">
            WAZUH <span className="text-[#00CCFF]">XDR</span>
          </h1>
          <p className="text-slate-300 font-bold uppercase tracking-[0.4em] text-xs md:text-sm max-w-2xl mx-auto leading-relaxed">
            Enterprise-Grade Defense with Open-Source Flexibility
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-[#0F172A] leading-tight">
                Master the World's Leading <span className="text-[#00CCFF]">Open Source SIEM</span>
              </h2>
              <p className="text-[#64748B] text-lg leading-relaxed font-medium">
                Wazuh has revolutionized the SIEM market by offering enterprise-grade capabilities for free. Our program is designed to turn you into a Wazuh Expert, capable of deploying, scaling, and engineering custom detections for global organizations.
              </p>
              <div className="flex flex-col gap-4">
                {[
                  "Engineer Custom XML Decoders",
                  "Automate Endpoint Active Response",
                  "Map Alerts to Global Compliance",
                  "Deploy High-Performance Agents"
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
                      { k: "Technology", v: "Wazuh SIEM/XDR" },
                      { k: "Role", v: "Security Engineer" },
                      { k: "Type", v: "Open Source Professional" },
                      { k: "Hands-on", v: "Agent & Manager Labs" },
                      { k: "Certification", v: "Trinix Wazuh Specialist" }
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
            <h2 className="font-headline text-3xl md:text-5xl font-bold text-[#0F172A] mb-6">Open Source Mastery</h2>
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
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-[#0F172A] text-center mb-16">The Wazuh Mastery Syllabus</h2>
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
          <h2 className="font-headline text-4xl md:text-6xl font-bold text-white mb-6">Master Open Source Defense</h2>
          <p className="text-slate-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-medium">Join the elite community of Wazuh experts protecting global infrastructure.</p>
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
                    Apply Now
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

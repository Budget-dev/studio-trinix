'use client';

import Image from "next/image";
import { ShieldCheck, Users, Target, CheckCircle2, ArrowRight } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useState } from "react";

export default function CyberArkPAMPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleApplyNow = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      const phoneNumber = "918001234567";
      const message = "Hello Trinix Global, I want to learn more about CyberArk PAM training.";
      const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank');
      setIsSubmitting(false);
    }, 4000);
  };

  const curriculum = [
    { id: "item-1", title: "Privileged Access Management Fundamentals", content: "Core concepts of PAM, identity security, and the CyberArk blueprint." },
    { id: "item-2", title: "CyberArk Architecture", content: "Deep dive into Vault (EPV), CPM, PVWA, and PSM components." },
    { id: "item-3", title: "Vaulting & Safe Management", content: "Designing safe structures, account onboarding, and access control." },
    { id: "item-4", title: "Session Monitoring & Isolation", content: "Configuring PSM for secure session recording and RDP/SSH isolation." },
    { id: "item-5", title: "Account Discovery & Onboarding", content: "Automating the discovery of privileged accounts across Windows and Unix." },
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <Image src="https://ramsinfosolutions.com/wp-content/uploads/2025/09/SOC-Analyst.avif" alt="CyberArk PAM" fill className="object-cover brightness-[0.4]" />
        <h1 className="relative z-10 font-headline text-4xl md:text-5xl text-white font-bold">CyberArk PAM Specialist</h1>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-[#0F172A] rounded-2xl overflow-hidden shadow-2xl">
            <Table>
              <TableHeader className="bg-[#003366]"><TableRow><TableHead className="text-white">Training Details</TableHead><TableHead className="text-white">Value</TableHead></TableRow></TableHeader>
              <TableBody>
                <TableRow><TableCell className="text-slate-300">Expertise</TableCell><TableCell className="text-[#00CCFF] font-bold">Privileged Access Management</TableCell></TableRow>
                <TableRow><TableCell className="text-slate-300">Lab Access</TableCell><TableCell className="text-[#00CCFF] font-bold">24/7 Dedicated Vault Lab</TableCell></TableRow>
                <TableRow><TableCell className="text-slate-300">Level</TableCell><TableCell className="text-[#00CCFF] font-bold">Advanced Administrator</TableCell></TableRow>
              </TableBody>
            </Table>
          </div>
          <div className="relative aspect-video rounded-3xl overflow-hidden">
            <Image src="https://ramsinfosolutions.com/wp-content/uploads/2025/09/SOC-Analyst-training.jpg" alt="CyberArk Labs" fill className="object-cover" />
          </div>
        </div>
      </section>

      <section className="py-24 max-w-4xl mx-auto px-4">
        <h2 className="text-center font-headline text-3xl font-bold mb-12">CyberArk Implementation Path</h2>
        <Accordion type="single" collapsible className="space-y-4">
          {curriculum.map((item) => (
            <AccordionItem key={item.id} value={item.id} className="bg-white rounded-xl border px-6 py-1"><AccordionTrigger className="font-bold text-[#0F172A]">{item.title}</AccordionTrigger><AccordionContent>{item.content}</AccordionContent></AccordionItem>
          ))}
        </Accordion>
      </section>

      <section className="bg-[#0F172A] py-16 text-center">
        <style dangerouslySetInnerHTML={{ __html: `.ai-wrapper { --accent-1: #00CCFF; --light-1: rgba(0, 204, 255, 0.4); --duration: 4s; position: relative; display: flex; justify-content: center; height: 140px; } .ai-btn-core { z-index: 10; width: 220px; height: 56px; border-radius: 14px; background: #0f172a; color: #fff; border: 2px solid #1e293b; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; overflow: hidden; } .animating .ai-btn-core { border-color: #00CCFF; animation: ai-pulse 4s infinite; } .animating .txt-1 { display: none; } .animating .txt-2 { display: block; } .txt-2 { display: none; }` }} />
        <h2 className="text-white font-headline text-3xl mb-8">Protect the Keys to Your Kingdom</h2>
        <div className={`ai-wrapper ${isSubmitting ? 'animating' : ''}`}>
          <button onClick={handleApplyNow} className="ai-btn-core">
            <span className="txt-1">Apply Now</span>
            <span className="txt-2">Thinking...</span>
          </button>
        </div>
      </section>
    </div>
  );
}

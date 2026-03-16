'use client';

import Image from "next/image";
import { ShieldCheck, Users, Target, CheckCircle2, ArrowRight } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useState } from "react";

export default function BeyondTrustPAMPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleApplyNow = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      const phoneNumber = "918001234567";
      const message = "Hello Trinix Global, I want to learn more about BeyondTrust PAM training.";
      const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank');
      setIsSubmitting(false);
    }, 4000);
  };

  const curriculum = [
    { id: "item-1", title: "BeyondTrust Architecture", content: "Understanding Password Safe, Privileged Remote Access, and BeyondInsight." },
    { id: "item-2", title: "Privileged Password Management", content: "Managing secrets, password rotation, and API-driven automation." },
    { id: "item-3", title: "Privileged Remote Access (PRA)", content: "Secure, agentless remote access for third parties and internal admins." },
    { id: "item-4", title: "Session Recording & Audit", content: "Capturing every keystroke and visual session for compliance." },
    { id: "item-5", title: "Identity Integration", content: "Connecting BeyondTrust with Active Directory and Azure AD." },
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <Image src="https://ramsinfosolutions.com/wp-content/uploads/2025/09/SOC-Analyst.avif" alt="BeyondTrust PAM" fill className="object-cover brightness-[0.4]" />
        <h1 className="relative z-10 font-headline text-4xl md:text-5xl text-white font-bold">BeyondTrust PAM Architect</h1>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-[#0F172A] rounded-2xl overflow-hidden shadow-2xl">
            <Table>
              <TableHeader className="bg-[#003366]"><TableRow><TableHead className="text-white">Training Category</TableHead><TableHead className="text-white">Details</TableHead></TableRow></TableHeader>
              <TableBody>
                <TableRow><TableCell className="text-slate-300">Technology</TableCell><TableCell className="text-[#00CCFF] font-bold">BeyondTrust PAM Stack</TableCell></TableRow>
                <TableRow><TableCell className="text-slate-300">Key Feature</TableCell><TableCell className="text-[#00CCFF] font-bold">Privileged Remote Access Specialist</TableCell></TableRow>
                <TableRow><TableCell className="text-slate-300">Level</TableCell><TableCell className="text-[#00CCFF] font-bold">Enterprise Administrator</TableCell></TableRow>
              </TableBody>
            </Table>
          </div>
          <div className="relative aspect-video rounded-3xl overflow-hidden">
            <Image src="https://ramsinfosolutions.com/wp-content/uploads/2025/09/SOC-Analyst-training.jpg" alt="BeyondTrust Labs" fill className="object-cover" />
          </div>
        </div>
      </section>

      <section className="py-24 max-w-4xl mx-auto px-4">
        <h2 className="text-center font-headline text-3xl font-bold mb-12">BeyondTrust Implementation</h2>
        <Accordion type="single" collapsible className="space-y-4">
          {curriculum.map((item) => (
            <AccordionItem key={item.id} value={item.id} className="bg-white rounded-xl border px-6 py-1"><AccordionTrigger className="font-bold text-[#0F172A]">{item.title}</AccordionTrigger><AccordionContent>{item.content}</AccordionContent></AccordionItem>
          ))}
        </Accordion>
      </section>

      <section className="bg-[#0F172A] py-16 text-center">
        <style dangerouslySetInnerHTML={{ __html: `.ai-wrapper { --accent-1: #00CCFF; --light-1: rgba(0, 204, 255, 0.4); --duration: 4s; position: relative; display: flex; justify-content: center; height: 140px; } .ai-btn-core { z-index: 10; width: 220px; height: 56px; border-radius: 14px; background: #0f172a; color: #fff; border: 2px solid #1e293b; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; overflow: hidden; } .animating .ai-btn-core { border-color: #00CCFF; animation: ai-pulse 4s infinite; } .animating .txt-1 { display: none; } .animating .txt-2 { display: block; } .txt-2 { display: none; }` }} />
        <h2 className="text-white font-headline text-3xl mb-8">Secure Access for the Modern Enterprise</h2>
        <div className={`ai-wrapper ${isSubmitting ? 'animating' : ''}`}>
          <button onClick={handleApplyNow} className="ai-btn-core">
            <span className="txt-1">Enroll Now</span>
            <span className="txt-2">Thinking...</span>
          </button>
        </div>
      </section>
    </div>
  );
}

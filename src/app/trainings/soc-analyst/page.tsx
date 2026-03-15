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

export default function SOCAnalystPage() {
  const features = [
    { title: "Live Interactive Sessions", desc: "Learn directly from our expert trainers in engaging, real-time classes.", icon: Users },
    { title: "Expert SOC Trainers", desc: "Learn from industry professionals with 15+ years of cybersecurity experience.", icon: ShieldCheck },
    { title: "Career Counseling", desc: "Receive guidance from experts to help shape and grow your cybersecurity career.", icon: Target },
    { title: "Affordable Fees", desc: "Quality training made accessible with flexible payment plans.", icon: CreditCard },
    { title: "Free Demo Class", desc: "Experience our teaching style before enrolling.", icon: PlayCircle },
    { title: "Hands-On Projects & Case Studies", desc: "Gain real-world experience through practical exercises and scenarios.", icon: FileCode2 },
    { title: "Practical-Focused Learning", desc: "More hands-on exposure than just theory.", icon: Lightbulb },
    { title: "Free Interview Preparation", desc: "Dedicated sessions to help you succeed in interviews.", icon: UserPlus },
  ];

  const curriculum = [
    { id: "item-1", title: "Introduction to SOC Teams in Organization and functionalities", content: "Understanding the role of a SOC Analyst, team structure, and how security operations fit into the broader organizational framework." },
    { id: "item-2", title: "Networking", content: "Deep dive into TCP/IP, OSI model, subnetting, routing, switching, and protocol analysis essential for threat detection." },
    { id: "item-3", title: "Security", content: "Core security concepts, CIA triad, access controls, and security architecture fundamentals." },
    { id: "item-4", title: "Network Security", content: "Firewalls, IDS/IPS, VPNs, and securing network infrastructure against modern threats." },
    { id: "item-5", title: "Cyber Attacks", content: "Analysis of common attack vectors like Malware, Phishing, SQL Injection, and Advanced Persistent Threats (APTs)." },
    { id: "item-6", title: "Real Time Work", content: "Simulated SOC environment work, log analysis, incident response workflows, and reporting." },
  ];

  const jobRoles = [
    "SOC Analyst (Level 1 / Level 2 / Level 3)",
    "Incident Response Specialist",
    "Threat Intelligence Analyst",
    "Cybersecurity Analyst",
    "Security Engineer",
    "Vulnerability Analyst / Penetration Tester",
    "IT Security Administrator",
    "Forensic Analyst",
    "Compliance & Risk Specialist",
    "Cybersecurity Consultant"
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <Image 
          src="https://ramsinfosolutions.com/wp-content/uploads/2025/09/SOC-Analyst.avif"
          alt="SOC Analyst Training Banner"
          fill
          className="object-cover brightness-[0.4]"
          priority
        />
        <div className="container relative z-10 text-center">
          <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
            SOC Analyst Training
          </h1>
        </div>
      </section>

      {/* Details Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="font-headline text-3xl font-bold text-[#0F172A] mb-12 text-left">
            SOC Analyst Training Details [Online Classes]
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="bg-[#0F172A] rounded-2xl overflow-hidden shadow-2xl border border-white/5">
              <Table>
                <TableHeader className="bg-[#003366]">
                  <TableRow className="hover:bg-transparent border-none">
                    <TableHead className="text-white font-bold uppercase tracking-wider text-[11px] h-14">Training</TableHead>
                    <TableHead className="text-white font-bold uppercase tracking-wider text-[11px] h-14">Training Details</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow className="border-b border-white/5 hover:bg-white/5">
                    <TableCell className="text-slate-300 font-medium text-sm py-5">Next batch Date & Time</TableCell>
                    <TableCell className="text-[#00CCFF] font-bold text-sm py-5">20th September 2025 – 10:00 AM IST</TableCell>
                  </TableRow>
                  <TableRow className="border-b border-white/5 hover:bg-white/5">
                    <TableCell className="text-slate-300 font-medium text-sm py-5">Training Modes</TableCell>
                    <TableCell className="text-[#00CCFF] font-bold text-sm py-5">Online & Offline</TableCell>
                  </TableRow>
                  <TableRow className="border-b border-white/5 hover:bg-white/5">
                    <TableCell className="text-slate-300 font-medium text-sm py-5">Contact Us</TableCell>
                    <TableCell className="text-[#00CCFF] font-bold text-sm py-5">info@trinixglobal.com</TableCell>
                  </TableRow>
                  <TableRow className="border-b border-white/5 hover:bg-white/5">
                    <TableCell className="text-slate-300 font-medium text-sm py-5">Course Duration</TableCell>
                    <TableCell className="text-[#00CCFF] font-bold text-sm py-5">60 Days (Monday to Friday)</TableCell>
                  </TableRow>
                  <TableRow className="hover:bg-white/5 border-none">
                    <TableCell className="text-slate-300 font-medium text-sm py-5">Demo Class Details:</TableCell>
                    <TableCell className="text-[#00CCFF] font-bold text-sm py-5">
                      <span className="underline cursor-pointer hover:text-white transition-colors">Enroll For the Free Demo</span>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
            <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <Image 
                src="https://ramsinfosolutions.com/wp-content/uploads/2025/09/SOC-Analyst-training.jpg"
                alt="SOC Analyst Training Session"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-24 bg-[#0F172A] text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#00CCFF]/5 rounded-full blur-[100px] -mr-48 -mt-48" />
        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-16">
            Key Features Of SOC Analyst Training
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {features.map((feature, idx) => (
              <div key={idx} className="flex gap-5 group">
                <div className="bg-[#00CCFF]/10 p-3 rounded-xl shrink-0 h-fit group-hover:bg-[#00CCFF] transition-colors duration-300">
                  <feature.icon className="w-6 h-6 text-[#00CCFF] group-hover:text-white" />
                </div>
                <div>
                  <h3 className="font-headline font-bold text-lg mb-2 group-hover:text-[#00CCFF] transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="font-headline text-3xl font-bold text-[#0F172A] mb-8">About SOC Analyst Training</h2>
          <div className="space-y-6 text-[#64748B] text-sm md:text-base leading-relaxed font-medium text-justify">
            <p>
              A Security Operations Center (SOC) Analyst is the first line of defense in protecting an organization's digital infrastructure. These professionals monitor, detect, and analyze security events across networks, servers, and applications — quickly responding to suspicious activity such as unauthorized access, malware infections, or data breaches. By using advanced tools like firewalls, intrusion detection systems, and threat intelligence platforms, SOC Analysts safeguard businesses from evolving cyber threats.
            </p>
            <p>
              At Trinix Global, our SOC Analyst Training is designed to help learners build the skills needed to excel in this fast-growing field. The program combines expert-led instruction with hands-on labs, real-world projects, and case studies, enabling you to confidently investigate incidents, mitigate risks, and strengthen an organization's security posture.
            </p>
            <p>
              Whether you're starting your cybersecurity career or looking to advance your skills, this course equips you with the knowledge, tools, and strategies to thrive as a SOC professional.
            </p>
            <p className="font-bold text-[#0F172A]">
              Take the next step toward becoming a certified SOC Analyst — enroll today and start building a secure future in cybersecurity.
            </p>
          </div>
        </div>
      </section>

      {/* Curriculum Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-headline text-3xl font-bold text-[#0F172A] text-center mb-16">
            SOC Analyst Training Curriculum
          </h2>
          <Accordion type="single" collapsible className="space-y-4">
            {curriculum.map((item) => (
              <AccordionItem key={item.id} value={item.id} className="bg-white rounded-xl border px-6 py-1 shadow-sm hover:shadow-md transition-all">
                <AccordionTrigger className="font-headline font-bold text-[#0F172A] hover:no-underline text-lg">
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

      {/* Job Opportunities Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="font-headline text-3xl font-bold text-[#0F172A] text-center mb-16">
            Job Opportunities After Completing SOC Analyst Course
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
            {jobRoles.map((role, idx) => (
              <div key={idx} className="flex items-center gap-4 py-3 border-b border-slate-100 group">
                <CheckCircle2 className="w-5 h-5 text-[#00CCFF] shrink-0" />
                <span className="text-slate-700 font-semibold group-hover:text-[#00CCFF] transition-colors">
                  {role}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer Section */}
      <section className="bg-[#0F172A] py-16 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 max-w-6xl mx-auto">
            <div className="text-left">
              <h2 className="font-headline text-2xl md:text-4xl font-bold text-white mb-3">
                Dreaming Of A Career In Cybersecurity?
              </h2>
              <p className="text-slate-400 text-sm md:text-base">
                Enroll now and unlock exciting opportunities in this fast-growing field.
              </p>
            </div>
            <Button size="lg" className="bg-[#4D4DFF] hover:bg-[#3D3DFF] text-white font-bold uppercase tracking-widest text-[11px] h-12 px-10 rounded-lg flex items-center gap-2">
              Book Demo <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#00CCFF]/5 to-transparent" />
      </section>
    </div>
  );
}

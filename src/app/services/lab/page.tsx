'use client';

import Image from "next/image";
import { FlaskConical, Zap, ShieldAlert, Globe, Cpu, Database, ArrowRight, CheckCircle2, History, Users2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export default function LabServicePage() {
  const labFeatures = [
    { 
      title: "On-Demand Sandboxes", 
      desc: "Instantly provision isolated environments for malware analysis and vulnerability research.",
      icon: FlaskConical 
    },
    { 
      title: "Custom Topologies", 
      desc: "Design and deploy complex multi-node network architectures in a virtualized space.",
      icon: Cpu 
    },
    { 
      title: "Snapshot & Rollback", 
      desc: "Never lose progress. Save the state of your research and revert instantly if a test fails.",
      icon: History 
    },
    { 
      title: "Shared Workspaces", 
      desc: "Collaborate with your security team in real-time within the same virtual perimeter.",
      icon: Users2 
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[550px] md:h-[700px] flex items-center overflow-hidden">
        <Image 
          src="https://img.freepik.com/free-photo/data-center-facility-employing-deep-learning-technology_482257-122622.jpg?t=st=1774335104~exp=1774338704~hmac=fa48681e7e791d9baf248b97f92b24b42ea6253571f9ce59ec51f2064d728e2b&w=1480" 
          alt="Advanced Lab Infrastructure" 
          fill 
          className="object-cover brightness-[0.35]"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/60 via-transparent to-[#0F172A]/80" />
        
        <div className="container relative z-10 mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto animate-in fade-in zoom-in-95 duration-1000">
            <Badge className="bg-[#00CCFF]/10 text-[#00CCFF] border-[#00CCFF]/20 px-4 py-1.5 mb-8 uppercase tracking-widest text-[10px] font-bold">
              Isolated Research Infrastructure
            </Badge>
            <h1 className="font-headline text-5xl md:text-8xl font-bold text-white mb-8 tracking-tighter leading-none">
              LAB AS A <span className="text-[#00CCFF]">SERVICE</span>
            </h1>
            <p className="text-slate-300 text-lg md:text-xl font-medium leading-relaxed mb-12 max-w-2xl mx-auto">
              Accelerate your security research with elite virtualized laboratories. Deploy, test, and destroy complex environments with full orchestrator control.
            </p>
            <div className="flex justify-center gap-6">
              <Button size="lg" className="bg-[#00CCFF] hover:bg-[#00B8E6] text-white font-bold h-16 px-12 rounded-xl text-xs tracking-widest uppercase shadow-2xl shadow-[#00CCFF]/20" asChild>
                <Link href="/contact">Request Lab Access</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section className="py-32 bg-slate-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-24">
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-[#0F172A] mb-6">Elite Research Capabilities</h2>
            <div className="w-24 h-1.5 bg-[#00CCFF] mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {labFeatures.map((feature, idx) => (
              <div key={idx} className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-2xl hover:border-[#00CCFF]/30 transition-all duration-500 group flex flex-col items-center text-center">
                <div className="bg-[#E6F7FF] p-5 rounded-2xl mb-8 group-hover:bg-[#00CCFF] transition-colors duration-500">
                  <feature.icon className="w-8 h-8 text-[#00CCFF] group-hover:text-white" />
                </div>
                <h3 className="font-headline text-xl font-bold text-[#0F172A] mb-4">{feature.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed font-medium">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lab Topologies */}
      <section className="py-32">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-10 animate-in fade-in slide-in-from-left-8 duration-1000">
              <h2 className="font-headline text-4xl md:text-6xl font-bold text-[#0F172A] leading-tight">Complex Network <br /><span className="text-[#00CCFF]">Orchestration</span></h2>
              <p className="text-slate-600 text-lg leading-relaxed font-medium">
                Whether you're simulating a corporate Active Directory environment or testing cloud-native security postures, our LaaS platform provides the mission-critical isolation you need.
              </p>
              <div className="space-y-6">
                {[
                  "Layer-2 & Layer-3 Virtual Networking",
                  "Deep Packet Inspection Capabilities",
                  "Integrated Kali & Security OS Templates",
                  "Full API Access for CI/CD Testing",
                  "High-Performance Bare Metal Hypervisors"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 text-slate-800 font-bold text-sm uppercase tracking-widest">
                    <div className="bg-[#00CCFF]/10 p-1 rounded-full">
                      <CheckCircle2 className="w-5 h-5 text-[#00CCFF]" />
                    </div>
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="relative aspect-square rounded-[3.5rem] overflow-hidden shadow-3xl">
              <Image 
                src="https://ramsinfosolutions.com/wp-content/uploads/2025/09/ai-cybersecurity.jpg" 
                alt="Lab Orchestration" 
                fill 
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0F172A]/40 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="container mx-auto px-4 pb-32">
        <div className="bg-[#0F172A] rounded-[3rem] p-16 md:p-24 text-center relative overflow-hidden shadow-3xl">
          <div className="max-w-3xl mx-auto relative z-10 animate-in fade-in zoom-in-95 duration-1000">
            <h2 className="font-headline text-4xl md:text-6xl font-bold text-white mb-10 leading-tight">
              Ready to launch your <span className="text-[#00CCFF]">Research Perimeter?</span>
            </h2>
            <p className="text-slate-400 text-lg md:text-xl mb-12 font-medium">
              Join elite security engineers who leverage Trinix Global for high-fidelity attack simulation and vulnerability labs.
            </p>
            <Button size="lg" className="bg-[#00CCFF] hover:bg-[#00B8E6] text-white font-bold uppercase tracking-widest text-[12px] h-16 px-12 rounded-2xl shadow-2xl shadow-[#00CCFF]/30 transition-all hover:scale-105 active:scale-95" asChild>
              <Link href="/contact" className="flex items-center gap-3">
                Establish Lab Connection <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] -mr-48 -mt-48" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] -ml-48 -mb-48" />
        </div>
      </section>
    </div>
  );
}

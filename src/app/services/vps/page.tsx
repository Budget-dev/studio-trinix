'use client';

import Image from "next/image";
import { Server, Zap, ShieldAlert, Globe, Cpu, Database, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Link from "next/link";

export default function VPSPage() {
  const serverSpecs = [
    { tier: "Performance Tier", cpu: "8 vCPU Cores", ram: "16GB DDR5", storage: "400GB NVMe SSD", network: "2.5 Gbps" },
    { tier: "Enterprise Tier", cpu: "16 vCPU Cores", ram: "32GB DDR5", storage: "800GB NVMe SSD", network: "5 Gbps" },
    { tier: "Quantum Tier", cpu: "32 vCPU Cores", ram: "64GB DDR5+ ECC", storage: "1.6TB NVMe SSD", network: "10 Gbps" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[500px] md:h-[650px] flex items-center overflow-hidden">
        <Image 
          src="https://img.freepik.com/free-photo/developer-identifying-server-issues_482257-81365.jpg?t=st=1774333796~exp=1774337396~hmac=a5d53a92cb2ab0a0bd725bbdb828f6809886ab9f48a393fc957a456157eec08c&w=1480" 
          alt="Elite VPS Infrastructure" 
          fill 
          className="object-cover brightness-[0.3]"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/80 to-transparent" />
        
        <div className="container relative z-10 mx-auto px-4">
          <div className="max-w-3xl animate-in fade-in slide-in-from-left-8 duration-1000">
            <Badge className="bg-[#00CCFF]/10 text-[#00CCFF] border-[#00CCFF]/20 px-4 py-1.5 mb-6 uppercase tracking-widest text-[10px] font-bold">
              Mission Critical Infrastructure
            </Badge>
            <h1 className="font-headline text-5xl md:text-7xl font-bold text-white mb-8 leading-[1.05] tracking-tighter">
              Elite <span className="text-[#00CCFF]">VPS</span> Cloud Orchestration
            </h1>
            <p className="text-slate-300 text-lg md:text-xl font-medium leading-relaxed mb-10 max-w-2xl">
              Experience unparalleled server performance with dedicated resources, NVMe storage, and global low-latency networking designed for secure enterprise deployments.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-[#00CCFF] hover:bg-[#00B8E6] text-white font-bold h-14 px-10 rounded-xl" asChild>
                <Link href="/contact">Deploy Instance Now</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Performance Stats */}
      <section className="py-24 bg-slate-50 border-b border-slate-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: Zap, label: "Network", val: "10Gbps Uplink" },
              { icon: ShieldAlert, label: "Security", val: "Advanced DDoS Shield" },
              { icon: Database, label: "Storage", val: "Pure NVMe SSD" },
              { icon: Globe, label: "Uptime", val: "99.99% SLA" }
            ].map((stat, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: `${idx * 150}ms` }}>
                <div className="bg-[#E6F7FF] p-4 rounded-xl">
                  <stat.icon className="w-6 h-6 text-[#00CCFF]" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                  <p className="text-xl font-headline font-bold text-[#0F172A]">{stat.val}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Content */}
      <section className="py-32">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
            <div className="space-y-8 animate-in fade-in slide-in-from-left-8 duration-1000">
              <h2 className="font-headline text-4xl md:text-5xl font-bold text-[#0F172A]">Why Choose Trinix <span className="text-[#00CCFF]">VPS?</span></h2>
              <div className="w-20 h-1.5 bg-[#00CCFF] rounded-full" />
              <p className="text-slate-600 text-lg leading-relaxed font-medium">
                Our Virtual Private Servers are built on a foundation of high-performance hardware and redundant networking. Unlike shared hosting, every VPS deployment is assigned dedicated CPU cores and RAM, ensuring your applications always have the power they need.
              </p>
              <ul className="space-y-4">
                {[
                  "Full Root Access for Complete Control",
                  "Automated Weekly Off-site Backups",
                  "Scalable Resources on Demand",
                  "Custom OS Installation Support",
                  "Dedicated IP Addresses"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700 font-bold text-sm">
                    <CheckCircle2 className="w-5 h-5 text-[#00CCFF]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-square rounded-[3rem] overflow-hidden shadow-3xl">
              <Image 
                src="https://ramsinfosolutions.com/wp-content/uploads/2025/09/ai-cybersecurity.jpg" 
                alt="Cyber Infrastructure" 
                fill 
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/40 to-transparent" />
            </div>
          </div>

          {/* Specs Table */}
          <div className="bg-[#0F172A] rounded-[3rem] p-8 md:p-16 shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="text-center mb-16">
              <h3 className="font-headline text-3xl md:text-4xl font-bold text-white mb-4">Instance Specifications</h3>
              <p className="text-slate-400 font-medium">Enterprise hardware configurations for demanding workloads.</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
              <Table>
                <TableHeader className="bg-white/10">
                  <TableRow className="border-none hover:bg-transparent">
                    <TableHead className="text-white font-bold uppercase tracking-widest text-[11px] h-16 px-8">Instance Tier</TableHead>
                    <TableHead className="text-white font-bold uppercase tracking-widest text-[11px] h-16 px-8">Compute (vCPU)</TableHead>
                    <TableHead className="text-white font-bold uppercase tracking-widest text-[11px] h-16 px-8">Memory (RAM)</TableHead>
                    <TableHead className="text-white font-bold uppercase tracking-widest text-[11px] h-16 px-8">Storage (NVMe)</TableHead>
                    <TableHead className="text-white font-bold uppercase tracking-widest text-[11px] h-16 px-8">Network Throughput</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {serverSpecs.map((spec, i) => (
                    <TableRow key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <TableCell className="text-[#00CCFF] font-black text-sm py-8 px-8">{spec.tier}</TableCell>
                      <TableCell className="text-slate-300 font-bold text-sm py-8 px-8">{spec.cpu}</TableCell>
                      <TableCell className="text-slate-300 font-bold text-sm py-8 px-8">{spec.ram}</TableCell>
                      <TableCell className="text-slate-300 font-bold text-sm py-8 px-8">{spec.storage}</TableCell>
                      <TableCell className="text-slate-300 font-bold text-sm py-8 px-8">{spec.network}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <div className="mt-16 text-center">
              <Button size="lg" className="bg-[#00CCFF] hover:bg-[#00B8E6] text-white font-bold uppercase tracking-widest text-[11px] h-16 px-12 rounded-xl" asChild>
                <Link href="/contact">Inquire for Custom Architecture</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-slate-50 py-24 text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <Cpu className="w-16 h-16 text-[#00CCFF] mx-auto mb-8 animate-pulse" />
          <h2 className="font-headline text-3xl md:text-5xl font-bold text-[#0F172A] mb-8">Deploy Your Mission Critical Infrastructure Today</h2>
          <p className="text-slate-500 text-lg mb-12 font-medium">Join elite organizations leveraging Trinix Global for high-performance cloud orchestration and security.</p>
          <Button variant="outline" className="border-2 border-[#0F172A] text-[#0F172A] font-bold h-16 px-12 rounded-xl hover:bg-[#0F172A] hover:text-white transition-all group" asChild>
            <Link href="/contact" className="flex items-center gap-3">
              Establish Connection <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

'use client';

import { Cloud, Shield, FlaskConical, CheckCircle2, Headset, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-[#E6F7FF] py-24">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="max-w-2xl">
            <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold text-[#0F172A] mb-8 leading-[1.1]">
              Our Expertise in<br />
              <span className="text-[#00CCFF]">Advanced Infrastructure</span>
            </h1>
            <p className="text-[#64748B] text-lg md:text-xl max-w-xl leading-relaxed font-medium">
              Innovative IT solutions tailored for your business growth and security. 
              We provide the foundation for your digital transformation through cutting-edge 
              cloud and security services.
            </p>
          </div>
        </div>
      </section>

      {/* Service Cards Section */}
      <section className="py-24 -mt-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* VPS Card */}
            <div className="bg-white rounded-[2.5rem] p-10 shadow-2xl shadow-blue-500/5 border border-slate-100 flex flex-col items-center text-center">
              <div className="bg-[#E6F7FF] p-5 rounded-2xl mb-8">
                <Cloud className="w-10 h-10 text-[#00CCFF]" />
              </div>
              <h3 className="font-headline text-2xl font-bold text-[#0F172A] mb-4">Virtual Private Servers</h3>
              <p className="text-[#64748B] text-sm mb-8 leading-relaxed px-2">
                High-performance, scalable hosting solutions for your critical applications. 
                Experience dedicated resources and lightning-fast speeds.
              </p>
              <ul className="text-left space-y-4 mb-10 w-full px-4">
                <li className="flex items-center gap-3 text-xs font-bold text-[#64748B] uppercase tracking-wider">
                  <div className="bg-[#00CCFF]/10 p-0.5 rounded-full"><CheckCircle2 className="w-4 h-4 text-[#00CCFF]" /></div> NVMe SSD Storage
                </li>
                <li className="flex items-center gap-3 text-xs font-bold text-[#64748B] uppercase tracking-wider">
                  <div className="bg-[#00CCFF]/10 p-0.5 rounded-full"><CheckCircle2 className="w-4 h-4 text-[#00CCFF]" /></div> Instant Provisioning
                </li>
                <li className="flex items-center gap-3 text-xs font-bold text-[#64748B] uppercase tracking-wider">
                  <div className="bg-[#00CCFF]/10 p-0.5 rounded-full"><CheckCircle2 className="w-4 h-4 text-[#00CCFF]" /></div> DDoS Protection
                </li>
              </ul>
              <Button className="w-full h-14 bg-[#00CCFF] hover:bg-[#00B8E6] text-white font-bold uppercase tracking-[0.15em] text-[10px] rounded-2xl shadow-lg shadow-[#00CCFF]/20 mt-auto">
                Explore VPS Plans
              </Button>
            </div>

            {/* SOC Card */}
            <div className="bg-white rounded-[2.5rem] p-10 shadow-2xl shadow-blue-500/5 border border-slate-100 flex flex-col items-center text-center">
              <div className="bg-[#E6F7FF] p-5 rounded-2xl mb-8">
                <Shield className="w-10 h-10 text-[#00CCFF]" />
              </div>
              <h3 className="font-headline text-2xl font-bold text-[#0F172A] mb-4">SOC as a Service</h3>
              <p className="text-[#64748B] text-sm mb-8 leading-relaxed px-2">
                24/7 security monitoring and incident response to protect your digital assets. 
                Our experts watch over your environment so you don't have to.
              </p>
              <ul className="text-left space-y-4 mb-10 w-full px-4">
                <li className="flex items-center gap-3 text-xs font-bold text-[#64748B] uppercase tracking-wider">
                  <div className="bg-[#00CCFF]/10 p-0.5 rounded-full"><CheckCircle2 className="w-4 h-4 text-[#00CCFF]" /></div> Real-time Threat Detection
                </li>
                <li className="flex items-center gap-3 text-xs font-bold text-[#64748B] uppercase tracking-wider">
                  <div className="bg-[#00CCFF]/10 p-0.5 rounded-full"><CheckCircle2 className="w-4 h-4 text-[#00CCFF]" /></div> Managed SIEM & Log Analysis
                </li>
                <li className="flex items-center gap-3 text-xs font-bold text-[#64748B] uppercase tracking-wider">
                  <div className="bg-[#00CCFF]/10 p-0.5 rounded-full"><CheckCircle2 className="w-4 h-4 text-[#00CCFF]" /></div> Compliance Reporting
                </li>
              </ul>
              <Button className="w-full h-14 bg-[#00CCFF] hover:bg-[#00B8E6] text-white font-bold uppercase tracking-[0.15em] text-[10px] rounded-2xl shadow-lg shadow-[#00CCFF]/20 mt-auto">
                View Security Stack
              </Button>
            </div>

            {/* LAB Card */}
            <div className="bg-white rounded-[2.5rem] p-10 shadow-2xl shadow-blue-500/5 border border-slate-100 flex flex-col items-center text-center">
              <div className="bg-[#E6F7FF] p-5 rounded-2xl mb-8">
                <FlaskConical className="w-10 h-10 text-[#00CCFF]" />
              </div>
              <h3 className="font-headline text-2xl font-bold text-[#0F172A] mb-4">LAB as a Service</h3>
              <p className="text-[#64748B] text-sm mb-8 leading-relaxed px-2">
                On-demand sandboxed environments for testing, development, and training. 
                Launch complex network topologies in minutes.
              </p>
              <ul className="text-left space-y-4 mb-10 w-full px-4">
                <li className="flex items-center gap-3 text-xs font-bold text-[#64748B] uppercase tracking-wider">
                  <div className="bg-[#00CCFF]/10 p-0.5 rounded-full"><CheckCircle2 className="w-4 h-4 text-[#00CCFF]" /></div> Virtualized Infrastructure
                </li>
                <li className="flex items-center gap-3 text-xs font-bold text-[#64748B] uppercase tracking-wider">
                  <div className="bg-[#00CCFF]/10 p-0.5 rounded-full"><CheckCircle2 className="w-4 h-4 text-[#00CCFF]" /></div> Snapshots & Rollbacks
                </li>
                <li className="flex items-center gap-3 text-xs font-bold text-[#64748B] uppercase tracking-wider">
                  <div className="bg-[#00CCFF]/10 p-0.5 rounded-full"><CheckCircle2 className="w-4 h-4 text-[#00CCFF]" /></div> Shared Team Workspaces
                </li>
              </ul>
              <Button className="w-full h-14 bg-[#00CCFF] hover:bg-[#00B8E6] text-white font-bold uppercase tracking-[0.15em] text-[10px] rounded-2xl shadow-lg shadow-[#00CCFF]/20 mt-auto">
                Access Lab Portal
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="pb-32 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="font-headline text-3xl font-bold text-[#0F172A] mb-12">Why Choose Trinix Global?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-50 flex items-start gap-5 transition-shadow hover:shadow-md">
              <div className="bg-[#E6F7FF] p-3 rounded-xl shrink-0">
                <Cloud className="w-6 h-6 text-[#00CCFF]" />
              </div>
              <div>
                <h4 className="font-headline font-bold text-[#0F172A] mb-1 text-base">99.9% Uptime</h4>
                <p className="text-[#64748B] text-[13px] leading-relaxed">
                  Our infrastructure is built for reliability you can count on 24/7/365.
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-50 flex items-start gap-5 transition-shadow hover:shadow-md">
              <div className="bg-[#E6F7FF] p-3 rounded-xl shrink-0">
                <Headset className="w-6 h-6 text-[#00CCFF]" />
              </div>
              <div>
                <h4 className="font-headline font-bold text-[#0F172A] mb-1 text-base">Expert Support</h4>
                <p className="text-[#64748B] text-[13px] leading-relaxed">
                  Dedicated technical team of certified engineers ready to assist.
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-50 flex items-start gap-5 transition-shadow hover:shadow-md">
              <div className="bg-[#E6F7FF] p-3 rounded-xl shrink-0">
                <ShieldCheck className="w-6 h-6 text-[#00CCFF]" />
              </div>
              <div>
                <h4 className="font-headline font-bold text-[#0F172A] mb-1 text-base">Global Compliance</h4>
                <p className="text-[#64748B] text-[13px] leading-relaxed">
                  Meeting international standards and strict security frameworks.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

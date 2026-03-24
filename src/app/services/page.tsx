'use client';

import { Cloud, Shield, FlaskConical, CheckCircle2, Headset, ShieldCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const SERVICES = [
  {
    id: "vps",
    title: "Virtual Private Servers",
    description: "High-performance, scalable hosting solutions for your critical applications. Experience dedicated resources and lightning-fast speeds.",
    icon: Cloud,
    features: ["NVMe SSD Storage", "Instant Provisioning", "Advanced DDoS Protection"],
    btnText: "Explore VPS Plans",
    href: "/services/vps"
  },
  {
    id: "soc",
    title: "SOC as a Service",
    description: "24/7 security monitoring and incident response to protect your digital assets. Our experts watch over your environment so you don't have to.",
    icon: Shield,
    features: ["Real-time Threat Detection", "Managed SIEM & Log Analysis", "Full Compliance Reporting"],
    btnText: "View Security Stack",
    href: "/services/soc"
  },
  {
    id: "lab",
    title: "LAB as a Service",
    description: "On-demand sandboxed environments for testing and development. Launch complex network topologies in minutes for research or training.",
    icon: FlaskConical,
    features: ["Virtualized Infrastructure", "Snapshots & Rollbacks", "Shared Team Workspaces"],
    btnText: "Access Lab Portal",
    href: "/services#lab"
  }
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-[#E6F7FF] py-28 md:py-36 relative overflow-hidden">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-3xl animate-in fade-in slide-in-from-left-8 duration-1000">
            <h1 className="font-headline text-5xl md:text-7xl font-bold text-[#0F172A] mb-10 leading-[1.05] tracking-tighter">
              Advanced <span className="text-[#00CCFF]">Cyber-Infrastructure</span> Solutions
            </h1>
            <p className="text-[#64748B] text-lg md:text-xl max-w-2xl leading-relaxed font-medium">
              We provide the mission-critical foundation for your digital transformation through state-of-the-art cloud orchestration and security surveillance.
            </p>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#00CCFF]/10 rounded-full blur-[150px] -mr-64 -mt-64" />
      </section>

      {/* Service Cards Section */}
      <section className="py-24 -mt-20 relative z-10">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {SERVICES.map((service, idx) => (
              <div 
                key={idx} 
                id={service.id} 
                className="service-plan group animate-in fade-in slide-in-from-bottom-8 duration-700" 
                style={{ animationDelay: `${idx * 150}ms` }}
              >
                <div className="inner p-10 pt-14">
                  <div className="bg-white p-4 rounded-2xl mb-8 shadow-sm group-hover:rotate-12 transition-transform duration-500">
                    <service.icon className="w-10 h-10 text-[#00CCFF]" />
                  </div>
                  <h3 className="title text-2xl font-bold mb-4">{service.title}</h3>
                  <p className="info text-slate-500 leading-relaxed mb-8">{service.description}</p>
                  <ul className="features mb-10">
                    {service.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-3 font-bold text-[#425275] text-[11px] uppercase tracking-widest">
                        <span className="icon">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="action mt-auto w-full">
                    <Link href={service.href} className="w-full">
                      <button className="plan-button w-full h-14 bg-[#00CCFF] hover:bg-[#00B8E6] text-white font-bold uppercase tracking-widest text-[11px] rounded-xl shadow-lg shadow-[#00CCFF]/20 transition-all active:scale-95">
                        {service.btnText}
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Value Props Section */}
      <section className="py-28 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h2 className="font-headline text-4xl font-bold text-[#0F172A] mb-4">The Trinix Advantage</h2>
            <div className="w-20 h-1 bg-[#00CCFF] mx-auto rounded-full" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: Cloud, title: "99.9% Uptime", desc: "Reliability you can bank on, powered by Tier-IV data centers and global redundancies." },
              { icon: Headset, title: "24/7 Expert Support", desc: "Our SOC-integrated support team is always active, providing elite technical guidance." },
              { icon: ShieldCheck, title: "Global Compliance", desc: "Meeting international security standards including ISO 27001, SOC2, and PCI-DSS." }
            ].map((prop, idx) => (
              <div key={idx} className="flex flex-col items-center text-center p-8 rounded-3xl hover:bg-slate-50 transition-colors duration-500 animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: `${idx * 200}ms` }}>
                <div className="bg-[#E6F7FF] p-5 rounded-2xl mb-6">
                  <prop.icon className="w-8 h-8 text-[#00CCFF]" />
                </div>
                <h4 className="font-headline font-bold text-[#0F172A] mb-3 text-xl">{prop.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed max-w-xs">{prop.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 pb-32">
        <div className="bg-[#0F172A] rounded-[3rem] p-16 md:p-24 text-center relative overflow-hidden shadow-3xl">
          <div className="max-w-3xl mx-auto relative z-10 animate-in fade-in zoom-in-95 duration-1000">
            <h2 className="font-headline text-4xl md:text-6xl font-bold text-white mb-10 leading-tight">
              Ready to secure your <span className="text-[#00CCFF]">Digital Future?</span>
            </h2>
            <p className="text-slate-400 text-lg md:text-xl mb-12 font-medium">
              Join thousands of organizations that trust Trinix Global for elite infrastructure and defensive surveillance.
            </p>
            <Button size="lg" className="bg-[#00CCFF] hover:bg-[#00B8E6] text-white font-bold uppercase tracking-widest text-[12px] h-16 px-12 rounded-2xl shadow-2xl shadow-[#00CCFF]/30 transition-all hover:scale-105 active:scale-95" asChild>
              <Link href="/contact" className="flex items-center gap-3">
                Establish Connection <ArrowRight className="w-5 h-5" />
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

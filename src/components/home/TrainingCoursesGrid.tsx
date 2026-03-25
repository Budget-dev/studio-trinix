'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const ALL_TRAININGS = [
  {
    title: "SOC Analyst Training",
    desc: "From Zero to Operational Readiness in 60 Days. Master Enterprise SIEM tools and incident response.",
    href: "/trainings/soc-analyst",
    image: "https://picsum.photos/seed/soc1/600/400",
    hint: "cybersecurity monitoring"
  },
  {
    title: "SOC Administration",
    desc: "Strategic Management for Enterprise Security Operations. Built for future C-Suite leaders.",
    href: "/trainings/soc-admin",
    image: "https://picsum.photos/seed/soc2/600/400",
    hint: "security management"
  },
  {
    title: "IBM QRadar SIEM",
    desc: "Master the world's most powerful SIEM platform. Deep dive into AQL and enterprise rule engineering.",
    href: "/trainings/qradar",
    image: "https://picsum.photos/seed/qradar/600/400",
    hint: "data analytics"
  },
  {
    title: "Splunk Elite",
    desc: "Data-driven defense for the modern enterprise. Master Search Processing Language (SPL) and Dashboards.",
    href: "/trainings/splunk",
    image: "https://picsum.photos/seed/splunk/600/400",
    hint: "big data"
  },
  {
    title: "Microsoft Sentinel",
    desc: "Scalable, Cloud-Native Intelligence for Next-Gen Defenders. Master KQL and cloud automation.",
    href: "/trainings/sentinel",
    image: "https://picsum.photos/seed/sentinel/600/400",
    hint: "cloud security"
  },
  {
    title: "Wazuh Open Source",
    desc: "Enterprise-Grade Defense with Open-Source Flexibility. Engineer custom XML decoders and response.",
    href: "/trainings/wazuh",
    image: "https://picsum.photos/seed/wazuh/600/400",
    hint: "open source"
  },
  {
    title: "CyberArk PAM",
    desc: "Protect the keys to your kingdom. Secure high-value credentials across hybrid-cloud environments.",
    href: "/trainings/cyberark-pam",
    image: "https://picsum.photos/seed/cyberark1/600/400",
    hint: "identity security"
  },
  {
    title: "CyberArk EPM",
    desc: "Eliminate administrative risk at the endpoint. Stop threats at the source with least privilege.",
    href: "/trainings/cyberark-epm",
    image: "https://picsum.photos/seed/cyberark2/600/400",
    hint: "endpoint defense"
  },
  {
    title: "BeyondTrust PAM",
    desc: "Secure access for the modern distributed enterprise. Architect agentless remote access.",
    href: "/trainings/beyondtrust-pam",
    image: "https://picsum.photos/seed/bt1/600/400",
    hint: "remote access"
  },
  {
    title: "BeyondTrust EPM",
    desc: "Eliminate local admin rights everywhere. Professional multi-OS privilege management.",
    href: "/trainings/beyondtrust-epm",
    image: "https://picsum.photos/seed/bt2/600/400",
    hint: "privilege management"
  },
  {
    title: "Microsoft Defender",
    desc: "Advanced Endpoint Detection & Response (EDR) Mastery. Stop threats across the modern fleet.",
    href: "/trainings/defender",
    image: "https://picsum.photos/seed/defender/600/400",
    hint: "microsoft security"
  }
];

export const TrainingCoursesGrid = () => {
  return (
    <section className="py-20 bg-slate-50 border-y border-slate-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-[#0F172A] mb-4 uppercase tracking-wider">
            All Training <span className="text-[#00CCFF]">Programs</span>
          </h2>
          <div className="w-20 h-1 bg-[#00CCFF] mx-auto rounded-full" />
          <p className="mt-6 text-[#64748B] font-medium max-w-2xl mx-auto">
            Explore our comprehensive curriculum designed by industry practitioners to build real-world operational readiness.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-items-center">
          {ALL_TRAININGS.map((course, index) => (
            <div key={index} className="w-full max-w-[300px] rounded-lg bg-white shadow-lg border border-slate-100 overflow-hidden flex flex-col hover:shadow-2xl hover:border-[#00CCFF]/30 transition-all duration-500 group animate-in fade-in slide-in-from-bottom-4" style={{ animationDelay: `${index * 50}ms` }}>
              {/* Image Container */}
              <div className="relative h-[160px] w-full bg-[#0F172A] overflow-hidden">
                <Image 
                  src={course.image} 
                  alt={course.title} 
                  fill 
                  className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                  data-ai-hint={course.hint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
              </div>
              
              {/* Content Container */}
              <div className="p-6 flex flex-col flex-grow">
                <Link href={course.href} className="no-underline">
                  <h3 className="text-[#111827] text-lg leading-tight font-bold hover:text-[#2563EB] transition-colors mb-3">
                    {course.title}
                  </h3>
                </Link>
                <p className="text-[#6B7280] text-sm leading-relaxed flex-grow font-medium">
                  {course.desc}
                </p>
                <Link 
                  className="inline-flex mt-6 text-white text-xs font-black uppercase tracking-widest items-center gap-2 bg-[#2563EB] px-4 py-2.5 rounded-md w-fit hover:bg-[#1d4ed8] transition-all group/btn shadow-md active:scale-95" 
                  href={course.href}
                >
                  Find out more
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover/btn:translate-x-1.5">
                    →
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const COURSES_PREVIEW = [
  {
    title: "SOC Analyst Training",
    desc: "From Zero to Operational Readiness in 60 Days. Master Enterprise SIEM tools and incident response.",
    href: "/trainings/soc-analyst",
    image: "https://picsum.photos/seed/soc-analyst/600/400"
  },
  {
    title: "IBM QRadar SIEM",
    desc: "Master the world's most powerful SIEM platform. Deep dive into AQL and enterprise rule engineering.",
    href: "/trainings/qradar",
    image: "https://picsum.photos/seed/qradar-cyber/600/400"
  },
  {
    title: "Splunk Elite",
    desc: "Data-driven defense for the modern enterprise. Master Search Processing Language (SPL) and Dashboards.",
    href: "/trainings/splunk",
    image: "https://picsum.photos/seed/splunk-data/600/400"
  },
  {
    title: "CyberArk PAM",
    desc: "Protect the keys to your kingdom. Secure high-value credentials across hybrid-cloud environments.",
    href: "/trainings/cyberark-pam",
    image: "https://picsum.photos/seed/cyberark-vault/600/400"
  }
];

export const TrainingCoursesGrid = () => {
  return (
    <section className="py-16 bg-slate-50 border-y border-slate-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl font-bold text-[#0F172A] mb-4 uppercase tracking-wider">
            Featured <span className="text-[#00CCFF]">Trainings</span>
          </h2>
          <div className="w-16 h-1 bg-[#00CCFF] mx-auto rounded-full" />
        </div>
        
        <div className="flex flex-wrap justify-center gap-8">
          {COURSES_PREVIEW.map((course, index) => (
            <div key={index} className="w-full max-w-[300px] rounded-lg bg-white shadow-md border border-slate-200 overflow-hidden flex flex-col hover:shadow-xl transition-all duration-300 group">
              {/* Image Container */}
              <div className="relative h-[150px] w-full bg-[#efcdff] overflow-hidden">
                <Image 
                  src={course.image} 
                  alt={course.title} 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  data-ai-hint="cybersecurity course"
                />
              </div>
              
              {/* Content Container */}
              <div className="p-[1.1rem] flex flex-col flex-grow">
                <Link href={course.href} className="no-underline group">
                  <span className="text-[#111827] text-[1.125rem] leading-[1.75rem] font-semibold hover:text-[#2563EB] transition-colors">
                    {course.title}
                  </span>
                </Link>
                <p className="mt-2 text-[#6B7280] text-[0.875rem] leading-[1.25rem] flex-grow">
                  {course.desc}
                </p>
                <Link 
                  className="inline-flex mt-4 text-white text-[0.875rem] font-medium items-center gap-1 bg-[#2563EB] px-[8px] py-[4px] rounded-[4px] w-fit hover:bg-[#1d4ed8] transition-all group/btn" 
                  href={course.href}
                >
                  Find out more
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover/btn:translate-x-1">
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

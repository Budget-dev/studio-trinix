
'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ALL_COURSES } from '@/components/courses/CourseData';
import { Badge } from '@/components/ui/badge';
import { Cpu, ShieldCheck, ArrowRight } from 'lucide-react';

export default function CoursesCatalogPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-28 bg-[#0F172A] relative overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10 animate-in fade-in slide-in-from-top-8 duration-1000">
          <Badge className="bg-[#00CCFF]/10 text-[#00CCFF] border-none px-6 py-2 text-[11px] font-bold uppercase tracking-[0.2em] rounded-full mb-8">
            The Elite Academy Catalog
          </Badge>
          <h1 className="font-headline text-5xl md:text-7xl font-bold text-white mb-8 tracking-tighter leading-[1.1]">
            Master Modern <span className="text-[#00CCFF]">Cyber-Defense</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-3xl mx-auto mb-12 font-medium leading-relaxed">
            From SOC Operations to Cloud SIEM and Identity Security. Explore our industry-standard certifications and high-intensity labs.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {["SOC Analyst", "SIEM Engineer", "PAM Architect", "EDR Specialist"].map((tag, idx) => (
              <span key={idx} className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase tracking-widest bg-white/5 px-5 py-2 rounded-full border border-white/10">
                <Cpu className="w-3 h-3 text-[#00CCFF]" /> {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,204,255,0.05),transparent)] pointer-events-none" />
      </section>

      {/* Course Grid Section */}
      <section className="py-32 bg-slate-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8 animate-in fade-in slide-in-from-left-8 duration-1000">
            <div>
              <h2 className="font-headline text-4xl font-bold text-[#0F172A] mb-4">
                Elite Training Tracks
              </h2>
              <div className="w-20 h-1.5 bg-[#00CCFF] rounded-full" />
            </div>
            <p className="text-[#64748B] text-lg font-medium max-w-md">
              Our programs are designed by enterprise practitioners to build real-world operational readiness.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
            {ALL_COURSES.map((course, idx) => (
              <div 
                key={course.id} 
                className="bg-white rounded-[1.5rem] border border-slate-100 shadow-2xl shadow-blue-900/5 hover:shadow-2xl hover:border-[#00CCFF]/30 transition-all duration-500 flex flex-col h-full animate-in fade-in slide-in-from-bottom-8"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                {/* Image */}
                <div className="relative h-[180px] w-full bg-[#0F172A] rounded-t-[1.5rem] overflow-hidden">
                  <Image 
                    src={course.image} 
                    alt={course.title} 
                    fill 
                    className="object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                    data-ai-hint={course.hint}
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-[#00CCFF] text-white text-[9px] font-black uppercase tracking-widest border-none">
                      {course.category}
                    </Badge>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">
                    <span>{course.level}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-300" />
                    <span>{course.duration}</span>
                  </div>
                  
                  <h3 className="font-headline text-xl font-bold text-[#0F172A] mb-4 leading-tight">
                    {course.title}
                  </h3>
                  
                  <p className="text-[#64748B] text-sm leading-relaxed mb-8 flex-grow font-medium">
                    {course.description}
                  </p>
                  
                  <div className="pt-6 border-t border-slate-100 mt-auto">
                    <Link 
                      href={course.href}
                      className="flex items-center justify-between w-full text-[#0F172A] font-black text-[11px] uppercase tracking-widest hover:text-[#00CCFF] transition-all group"
                    >
                      Syllabus Details <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2 text-[#00CCFF]" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 text-center">
          <div className="bg-[#E6F7FF] w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-lg shadow-blue-100">
            <ShieldCheck className="w-8 h-8 text-[#00CCFF]" />
          </div>
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-[#0F172A] mb-6">Certified Training Hub</h2>
          <p className="text-slate-500 max-w-2xl mx-auto mb-16 font-medium">
            Join the ranks of elite security engineers who leverage Trinix Global for high-fidelity attack simulation and vulnerability labs.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40">
            {["IBM QRadar", "Splunk>", "Microsoft Sentinel", "CyberArk", "BeyondTrust", "Wazuh"].map((brand, idx) => (
              <span key={idx} className="font-headline font-bold text-slate-700 text-xl md:text-2xl">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

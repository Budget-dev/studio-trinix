
'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ALL_COURSES } from '@/components/courses/CourseData';
import { ArrowRight } from 'lucide-react';

export const TrainingCoursesGrid = () => {
  // Show only top 4 featured courses on homepage
  const featuredCourses = ALL_COURSES.slice(0, 4);

  return (
    <section className="py-20 bg-slate-50 border-y border-slate-100">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="font-headline text-3xl md:text-5xl font-bold text-[#0F172A] mb-4 uppercase tracking-tight">
              Training India’s Next <br className="hidden md:block" />
              <span className="text-[#00CCFF]">Cyber Warriors</span>
            </h2>
            <div className="w-20 h-1.5 bg-[#00CCFF] rounded-full mb-6" />
            <p className="text-[#64748B] font-medium text-base md:text-lg">
              Industry-standard certifications and high-intensity labs designed by enterprise practitioners to build real-world operational readiness.
            </p>
          </div>
          <Link 
            href="/courses"
            className="group flex items-center gap-3 bg-[#0F172A] hover:bg-[#00CCFF] text-white font-black text-[11px] uppercase tracking-widest px-8 py-4 rounded-xl transition-all shadow-xl shadow-blue-900/10 active:scale-95 self-start md:self-end"
          >
            Explore All Courses <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 justify-items-center">
          {featuredCourses.map((course, index) => (
            <div key={course.id} className="w-full max-w-[300px] rounded-2xl bg-white shadow-2xl shadow-blue-900/5 border border-slate-100 overflow-hidden flex flex-col hover:shadow-2xl hover:border-[#00CCFF]/30 transition-all duration-500 group animate-in fade-in slide-in-from-bottom-4" style={{ animationDelay: `${index * 100}ms` }}>
              {/* Image Container */}
              <div className="relative h-[160px] w-full bg-[#0F172A] overflow-hidden">
                <Image 
                  src={course.image} 
                  alt={course.title} 
                  fill 
                  className="object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                  data-ai-hint={course.hint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
              </div>
              
              {/* Content Container */}
              <div className="p-6 flex flex-col flex-grow">
                <Link href={course.href} className="no-underline">
                  <h3 className="text-[#111827] text-lg leading-tight font-bold hover:text-[#00CCFF] transition-colors mb-3">
                    {course.title}
                  </h3>
                </Link>
                <p className="text-[#6B7280] text-sm leading-relaxed flex-grow font-medium">
                  {course.description}
                </p>
                <Link 
                  className="inline-flex mt-6 text-white text-[10px] font-black uppercase tracking-widest items-center gap-2 bg-[#2563EB] px-5 py-3 rounded-lg w-fit hover:bg-[#1d4ed8] transition-all group/btn shadow-md active:scale-95" 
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

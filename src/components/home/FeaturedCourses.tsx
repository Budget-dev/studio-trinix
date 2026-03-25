
"use client"

import Link from "next/link"
import Image from "next/image"
import { ALL_COURSES } from "@/components/courses/CourseData"

export function FeaturedCourses() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-xl">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-[#0F172A] mb-4">
              Training India’s Next Cyber<br />Warriors
            </h2>
            <p className="text-[#64748B] text-sm md:text-base leading-relaxed">
              Industry-standard certifications and hands-on training for budding cybersecurity professionals.
            </p>
          </div>
          <Link 
            href="/courses" 
            className="text-[#00CCFF] font-bold text-xs uppercase tracking-widest border-b-2 border-[#00CCFF] pb-1 hover:text-[#00B8E6] hover:border-[#00B8E6] transition-colors self-start md:self-end mb-1"
          >
            Explore All Courses
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {ALL_COURSES.slice(0, 4).map((course) => (
            <Link key={course.id} href={course.href} className="group cursor-pointer">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-5 bg-slate-100">
                <Image 
                  src={course.image} 
                  alt={course.title} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-headline text-lg font-bold text-[#0F172A] mb-1">
                {course.title}
              </h3>
              <p className="text-[#64748B] text-xs font-medium line-clamp-2">
                {course.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

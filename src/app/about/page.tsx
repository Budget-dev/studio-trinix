'use client';

import Image from "next/image";
import { Target, TrendingUp, Gem, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function AboutPage() {
  const logos = [
    { name: "Flipkart", url: "https://placehold.co/120x40/ffffff/003366?text=Flipkart" },
    { name: "Amazon", url: "https://placehold.co/120x40/ffffff/003366?text=Amazon" },
    { name: "Deloitte", url: "https://placehold.co/120x40/ffffff/003366?text=Deloitte" },
    { name: "Bajaj", url: "https://placehold.co/120x40/ffffff/003366?text=Bajaj" },
    { name: "Airbnb", url: "https://placehold.co/120x40/ffffff/003366?text=Airbnb" },
    { name: "Adobe", url: "https://placehold.co/120x40/ffffff/003366?text=Adobe" },
    { name: "Accenture", url: "https://placehold.co/120x40/ffffff/003366?text=Accenture" },
    { name: "Zoho", url: "https://placehold.co/120x40/ffffff/003366?text=Zoho" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[300px] md:h-[450px] flex items-center justify-center overflow-hidden">
        <Image 
          src="https://ramsinfosolutions.com/wp-content/uploads/2025/09/About-.avif" 
          alt="About Trinix Global" 
          fill 
          className="object-cover brightness-50"
          priority
        />
        <div className="relative z-10 text-center">
          <h1 className="font-headline text-5xl md:text-7xl font-bold text-white tracking-tight">
            About
          </h1>
        </div>
      </section>

      {/* What Drives Us Section */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-[#0F172A] mb-16">
            What Drive Us ?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* Our Mission */}
            <div className="bg-white p-10 rounded-2xl shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] flex flex-col items-center text-center border border-slate-100 hover:-translate-y-2 transition-transform duration-300">
              <div className="mb-8 p-4 bg-red-50 rounded-full">
                <Target className="w-12 h-12 text-red-500" />
              </div>
              <h3 className="font-headline text-2xl font-bold text-[#0F172A] mb-4">Our Mission</h3>
              <p className="text-[#64748B] text-sm leading-relaxed font-medium">
                At Trinix Global, we are passionate about empowering individuals and 
                organizations to stay ahead in today's rapidly evolving digital world. As a 
                premier cybersecurity training institute, we specialize in delivering 
                industry-focused programs designed to build strong technical expertise and 
                practical skills.
              </p>
            </div>

            {/* Our Vision */}
            <div className="bg-white p-10 rounded-2xl shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] flex flex-col items-center text-center border border-slate-100 hover:-translate-y-2 transition-transform duration-300">
              <div className="mb-8 p-4 bg-blue-50 rounded-full">
                <TrendingUp className="w-12 h-12 text-blue-500" />
              </div>
              <h3 className="font-headline text-2xl font-bold text-[#0F172A] mb-4">Our Vision</h3>
              <p className="text-[#64748B] text-sm leading-relaxed font-medium">
                To be a leading institute in cybersecurity education, recognized for producing 
                skilled professionals who protect digital ecosystems, drive innovation, and 
                raise the standard of security practices worldwide.
              </p>
            </div>

            {/* Core Values */}
            <div className="bg-white p-10 rounded-2xl shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] flex flex-col items-start text-left border border-slate-100 hover:-translate-y-2 transition-transform duration-300">
              <div className="mb-8 p-4 bg-red-50 rounded-full self-center">
                <Gem className="w-12 h-12 text-red-600" />
              </div>
              <h3 className="font-headline text-2xl font-bold text-[#0F172A] mb-6 self-center">Core Values</h3>
              <ul className="space-y-4 w-full">
                {["Excellence in Learning", "Integrity", "Innovation", "Collaboration", "Social Responsibility"].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm font-bold text-[#0F172A]">
                    <div className="bg-pink-100 p-1 rounded-full">
                      <CheckCircle2 className="w-4 h-4 text-pink-600" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Main About Content Section */}
      <section className="bg-[#0F172A] py-20 overflow-hidden">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 text-left">
              <h2 className="font-headline text-3xl md:text-5xl font-bold text-white leading-tight">
                About Us – <span className="text-[#00CCFF]">Trinix Global</span>
              </h2>
              <div className="space-y-6 text-slate-300 text-sm md:text-base leading-relaxed font-medium">
                <p>
                  At Trinix Global, we are passionate about empowering individuals and 
                  organizations to stay ahead in today's rapidly evolving digital world. As a 
                  premier cybersecurity training institute, we specialize in delivering 
                  industry-focused programs designed to build strong technical expertise and 
                  practical skills.
                </p>
                <p>
                  With a team of experienced trainers and real-world practitioners, we offer 
                  hands-on learning in areas such as ethical hacking, network security, cloud 
                  security, incident response, risk management, and compliance. Our 
                  curriculum blends theory with practical labs, ensuring learners gain the 
                  confidence to tackle real-life security challenges.
                </p>
                <p>
                  Whether you're an aspiring professional, a corporate team, or an 
                  organization looking to upskill your workforce, Trinix Global provides the 
                  tools, knowledge, and guidance to secure your future in cybersecurity. We 
                  are committed to helping you achieve excellence and become part of the 
                  next generation of cybersecurity leaders.
                </p>
              </div>
            </div>
            <div className="relative aspect-square w-full max-w-xl mx-auto lg:ml-auto">
              <Image 
                src="https://ramsinfosolutions.com/wp-content/uploads/2025/09/cta1-1.webp" 
                alt="Expert Specialist" 
                fill 
                className="object-contain"
                data-ai-hint="professional cybersecurity woman"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Logo Bar */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-[0_10px_50px_rgba(0,0,0,0.05)] p-8 flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <p className="font-headline font-bold text-[#0F172A] text-sm whitespace-nowrap uppercase tracking-wider">
              Students at Top Companies
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 flex-grow grayscale opacity-70">
              {logos.map((logo, idx) => (
                <Image 
                  key={idx} 
                  src={logo.url} 
                  alt={logo.name} 
                  width={100} 
                  height={30} 
                  className="object-contain"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-[#020617] py-20 text-center relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="font-headline text-3xl md:text-5xl font-bold text-white mb-6">
            Dreaming Of A Career In Cybersecurity?
          </h2>
          <p className="text-slate-400 text-base md:text-lg mb-10 max-w-2xl mx-auto">
            Enroll now and unlock exciting opportunities in this fast-growing field.
          </p>
          
          <div className="flex justify-center">
            <Button size="lg" className="bg-[#4F46E5] hover:bg-[#4338CA] text-white font-bold h-14 px-12 rounded-xl flex items-center gap-3 transition-all hover:scale-105" asChild>
              <Link href="/contact">
                Book Demo <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-[100px] -mr-32 -mt-32" />
      </section>
    </div>
  );
}

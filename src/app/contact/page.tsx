'use client';

import { Mail, Phone, MapPin, Loader2, MessageSquare, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";
import Image from "next/image";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate processing before redirecting to WhatsApp
    setTimeout(() => {
      const phoneNumber = "918001234567";
      const message = "Hello Trinix Global, I am interested in your services/trainings. Please get in touch.";
      const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank');
      setIsSubmitting(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[350px] md:h-[500px] flex items-center justify-center overflow-hidden">
        <Image 
          src="https://ramsinfosolutions.com/wp-content/uploads/2025/09/contact.avif" 
          alt="Contact Trinix Global" 
          fill 
          className="object-cover brightness-[0.4]"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/40 to-[#0F172A]/80" />
        <div className="container relative z-10 mx-auto px-4 text-center max-w-5xl animate-in fade-in zoom-in-95 duration-1000">
          <h1 className="font-headline text-4xl md:text-8xl font-bold text-white mb-4 md:mb-6 tracking-tighter">
            CONTACT <span className="text-[#00CCFF]">US</span>
          </h1>
          <p className="text-slate-300 text-sm md:text-xl max-w-2xl mx-auto font-medium leading-relaxed uppercase tracking-[0.15em] md:tracking-[0.2em]">
            Get in touch with our team for expert cybersecurity solutions
          </p>
        </div>
      </section>

      <section className="py-16 md:py-32">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Contact Info */}
            <div className="space-y-12 md:space-y-16 animate-in fade-in slide-in-from-left-12 duration-1000">
              <div>
                <h2 className="font-headline text-3xl md:text-4xl font-bold text-[#0F172A] mb-6 md:mb-8">Reach Out</h2>
                <p className="text-[#64748B] text-base md:text-lg leading-relaxed mb-8 md:mb-10 font-medium">
                  Whether you have questions about our training programs or need high-performance infrastructure solutions, our team is here to help.
                </p>
              </div>

              <div className="space-y-8 md:space-y-10">
                {[
                  { icon: Mail, label: "Email Us", val: "info@trinixglobal.com" },
                  { icon: Phone, label: "Call Us", val: "+91 (800) 123-4567" },
                  { icon: MapPin, label: "Our Office", val: "Digital Defense Hub, Sector 62, Noida, India" }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4 md:gap-6 group">
                    <div className="bg-[#E6F7FF] p-4 md:p-5 rounded-2xl shrink-0 group-hover:bg-[#00CCFF] transition-colors duration-500">
                      <item.icon className="w-6 h-6 md:w-7 md:h-7 text-[#00CCFF] group-hover:text-white transition-colors duration-500" />
                    </div>
                    <div>
                      <h4 className="font-headline font-bold text-[#0F172A] text-lg md:text-xl mb-1">{item.label}</h4>
                      <p className="text-[#64748B] font-medium text-sm md:text-lg">{item.val}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-slate-50 border border-slate-100 p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] flex items-center gap-6 md:gap-8 shadow-sm">
                <div className="bg-white p-3 md:p-4 rounded-2xl shadow-sm shrink-0">
                  <Clock className="w-6 h-6 md:w-8 md:h-8 text-[#00CCFF]" />
                </div>
                <div>
                  <p className="text-[#0F172A] font-bold text-base md:text-lg">Response Time</p>
                  <p className="text-[#64748B] font-medium text-xs md:text-base">We usually respond within 24 business hours.</p>
                </div>
              </div>
            </div>

            {/* General Contact Form */}
            <div className="animate-in fade-in slide-in-from-right-12 duration-1000">
              <Card className="border-none shadow-2xl shadow-blue-900/10 rounded-[2rem] md:rounded-[3rem] overflow-hidden">
                <CardContent className="p-8 md:p-16">
                  <div className="flex items-center gap-4 mb-10 md:mb-12">
                    <MessageSquare className="w-6 h-6 text-[#00CCFF]" />
                    <h3 className="font-headline text-2xl md:text-3xl font-bold text-[#0F172A]">Send a Message</h3>
                  </div>
                  
                  <form onSubmit={handleFormSubmit} className="space-y-6 md:space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                      <div className="space-y-3">
                        <label className="text-[10px] font-bold text-[#64748B] uppercase tracking-widest ml-1">Full Name</label>
                        <Input placeholder="Your Name" className="h-12 md:h-14 border-slate-200 focus:border-[#00CCFF] rounded-xl text-base md:text-lg px-5 md:px-6" required />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-bold text-[#64748B] uppercase tracking-widest ml-1">Email Address</label>
                        <Input type="email" placeholder="email@example.com" className="h-12 md:h-14 border-slate-200 focus:border-[#00CCFF] rounded-xl text-base md:text-lg px-5 md:px-6" required />
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-[#64748B] uppercase tracking-widest ml-1">Subject</label>
                      <Input placeholder="How can we help you?" className="h-12 md:h-14 border-slate-200 focus:border-[#00CCFF] rounded-xl text-base md:text-lg px-5 md:px-6" required />
                    </div>

                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-[#64748B] uppercase tracking-widest ml-1">Message</label>
                      <Textarea placeholder="Type your message here..." className="min-h-[140px] md:min-h-[160px] border-slate-200 focus:border-[#00CCFF] rounded-xl resize-none text-base md:text-lg p-5 md:px-6" required />
                    </div>

                    <div className="pt-4 md:pt-6">
                      <button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="group relative w-full px-8 md:px-10 py-5 md:py-6 rounded-2xl bg-black text-cyan-400 font-bold tracking-widest uppercase text-[11px] md:text-sm border border-cyan-500/50 hover:border-cyan-500 transition-all duration-300 ease-in-out hover:text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.25)] hover:shadow-[0_0_35px_rgba(34,211,238,0.45)] active:translate-y-1 active:shadow-[0_0_15px_rgba(34,211,238,0.45)] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        <span className="flex items-center justify-center gap-3 relative z-10">
                          {isSubmitting ? (
                            <>
                              <Loader2 className="w-5 h-5 animate-spin" />
                              SENDING...
                            </>
                          ) : (
                            <>
                              <svg fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5 transition-transform duration-300 group-hover:scale-125">
                                <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                              </svg>
                              Submit Message
                              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 transition-all duration-300 group-hover:-rotate-45 group-hover:scale-150">
                                <path d="M12 2v20m0-20L4 12m8-10l8 10" />
                              </svg>
                            </>
                          )}
                        </span>
                        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-cyan-600/25 to-blue-600/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl rounded-md" />
                        <div className="absolute -inset-1 -z-10 bg-gradient-to-r from-cyan-600 to-blue-600 opacity-20 group-hover:opacity-30 blur-xl rounded-md transition-all duration-300 group-hover:blur-2xl" />
                      </button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

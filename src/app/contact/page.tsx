'use client';

import { Mail, Phone, MapPin, Send, MessageSquare, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      const phoneNumber = "918001234567";
      const message = "Hello Trinix Global, I am requesting a secure session regarding your cybersecurity programs.";
      const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank');
      setIsSubmitting(false);
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* High-Visibility AI Styles */}
      <style dangerouslySetInnerHTML={{ __html: `
        .ai-wrapper {
          --accent-1: #00CCFF;
          --light-1: rgba(0, 204, 255, 0.4);
          --duration: 4s;
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
          height: 140px;
        }
        .ai-btn-core {
          position: relative;
          z-index: 10;
          width: 240px;
          height: 60px;
          border-radius: 16px;
          background-color: #0f172a;
          color: #fff;
          border: 2px solid #1e293b;
          font-size: 14px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          cursor: pointer;
          transition: all 0.5s ease;
          box-shadow: 0 10px 40px -15px var(--light-1);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .animating .ai-btn-core { border-color: var(--accent-1); box-shadow: 0 0 40px var(--light-1); animation: ai-pulse var(--duration) infinite; }
        .animating .txt-1 { display: none; }
        .animating .txt-2 { display: block; animation: ai-text-pulse 2s infinite; }
        .txt-2 { display: none; }
        @keyframes ai-pulse { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.05); opacity: 0.9; } }
        @keyframes ai-text-pulse { 0%, 100% { opacity: 1; text-shadow: 0 0 10px #00CCFF; } 50% { opacity: 0.5; text-shadow: 0 0 0px #00CCFF; } }
      ` }} />

      {/* Hero Section */}
      <section className="bg-[#E6F7FF] py-28 relative overflow-hidden">
        <div className="container mx-auto px-4 text-center max-w-5xl animate-in fade-in slide-in-from-top-8 duration-1000">
          <h1 className="font-headline text-5xl md:text-7xl font-bold text-[#0F172A] mb-10 tracking-tighter">
            ESTABLISH <span className="text-[#00CCFF]">CONTACT</span>
          </h1>
          <p className="text-[#64748B] text-lg md:text-xl max-w-2xl mx-auto font-medium leading-relaxed">
            Ready to fortify your future? Our elite security team is standing by to help you navigate the modern cyber landscape.
          </p>
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,204,255,0.05),transparent)] pointer-events-none" />
      </section>

      <section className="py-32">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            {/* Contact Info */}
            <div className="space-y-16 animate-in fade-in slide-in-from-left-12 duration-1000">
              <div>
                <h2 className="font-headline text-4xl font-bold text-[#0F172A] mb-8">Direct Access</h2>
                <p className="text-[#64748B] text-lg leading-relaxed mb-10 font-medium">
                  Whether you're looking for corporate infrastructure training or individual skill mastery, reach out through our encrypted channels.
                </p>
              </div>

              <div className="space-y-10">
                {[
                  { icon: Mail, label: "Email Securely", val: "info@trinixglobal.com" },
                  { icon: Phone, label: "Hotline", val: "+91 (800) 123-4567" },
                  { icon: MapPin, label: "Hub Location", val: "Digital Defense Hub, Sector 62, Noida, India" }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-6 group">
                    <div className="bg-[#E6F7FF] p-5 rounded-2xl shrink-0 group-hover:bg-[#00CCFF] transition-colors duration-500">
                      <item.icon className="w-7 h-7 text-[#00CCFF] group-hover:text-white transition-colors duration-500" />
                    </div>
                    <div>
                      <h4 className="font-headline font-bold text-[#0F172A] text-xl mb-1">{item.label}</h4>
                      <p className="text-[#64748B] font-medium text-lg">{item.val}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-slate-50 border border-slate-100 p-10 rounded-[2.5rem] flex items-center gap-8 shadow-sm">
                <div className="bg-white p-4 rounded-2xl shadow-sm">
                  <Clock className="w-8 h-8 text-[#00CCFF]" />
                </div>
                <div>
                  <p className="text-[#0F172A] font-bold text-lg">Response Time SLA</p>
                  <p className="text-[#64748B] font-medium">Guaranteed within 24 business hours</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="animate-in fade-in slide-in-from-right-12 duration-1000">
              <Card className="border-none shadow-2xl shadow-blue-900/10 rounded-[3rem] overflow-hidden">
                <CardContent className="p-12 md:p-16">
                  <div className="flex items-center gap-4 mb-12">
                    <MessageSquare className="w-6 h-6 text-[#00CCFF]" />
                    <h3 className="font-headline text-3xl font-bold text-[#0F172A]">Secure Message</h3>
                  </div>
                  
                  <form onSubmit={handleFormSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <label className="text-[11px] font-bold text-[#64748B] uppercase tracking-widest ml-1">Agent Name</label>
                        <Input placeholder="John Doe" className="h-14 border-slate-200 focus:border-[#00CCFF] rounded-xl text-lg px-6" required />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[11px] font-bold text-[#64748B] uppercase tracking-widest ml-1">Secure Email</label>
                        <Input type="email" placeholder="john@example.com" className="h-14 border-slate-200 focus:border-[#00CCFF] rounded-xl text-lg px-6" required />
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <label className="text-[11px] font-bold text-[#64748B] uppercase tracking-widest ml-1">Communication Topic</label>
                      <Input placeholder="SOC Training Inquiry" className="h-14 border-slate-200 focus:border-[#00CCFF] rounded-xl text-lg px-6" required />
                    </div>

                    <div className="space-y-3">
                      <label className="text-[11px] font-bold text-[#64748B] uppercase tracking-widest ml-1">Mission Details</label>
                      <Textarea placeholder="Describe your requirements..." className="min-h-[160px] border-slate-200 focus:border-[#00CCFF] rounded-xl resize-none text-lg p-6" required />
                    </div>

                    {/* Animated Secure Link Button */}
                    <div className={`ai-wrapper ${isSubmitting ? 'animating' : ''} pt-6`}>
                      <button type="submit" className="ai-btn-core" disabled={isSubmitting}>
                        <span className="txt-1">Establish Link</span>
                        <span className="txt-2">Establishing...</span>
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

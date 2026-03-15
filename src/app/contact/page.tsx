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
    
    // Redirect to WhatsApp after a brief delay to show animation
    setTimeout(() => {
      const phoneNumber = "918001234567"; // Professional number from contact info
      const message = "Hello Trinix Global, I would like to inquire about your cybersecurity training programs.";
      const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank');
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Custom Styles for the Animated Button */}
      <style dangerouslySetInnerHTML={{ __html: `
        .ai-wrapper {
          --accent-1: #00CCFF;
          --accent-2: #006bb3;
          --accent-3: #00CCFF;
          --accent-4: rgba(0, 204, 255, 0.4);
          --light-1: rgba(0, 204, 255, 0.15);
          --light-2: rgba(0, 107, 179, 0.15);
          --duration: 4s;
          --transition: 0.5s;
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
          height: 120px;
        }
        .ai-light-1, .ai-light-2 {
          pointer-events: none;
          position: absolute;
          top: -20px;
          left: -30px;
          width: 100px;
          height: 70px;
          border-radius: 50%;
          background-color: var(--light-1);
          filter: blur(24px);
          z-index: 1;
          transition: opacity var(--transition) ease, top var(--transition) ease, left var(--transition) ease;
          opacity: 0.4;
        }
        .ai-light-2 {
          top: auto;
          bottom: -20px;
          left: auto;
          right: -20px;
          width: 80px;
          height: 40px;
          background-color: var(--light-2);
          transition-duration: calc(var(--transition) * 2);
          z-index: -1;
          opacity: 0.25;
        }
        .ai-bg {
          position: absolute;
          z-index: 0;
          fill: none;
          transition: filter var(--transition) ease;
        }
        .ai-line-bg { stroke: rgba(0,0,0,0.05); stroke-width: 0.5; }
        .ai-line {
          stroke: none;
          stroke-width: 0;
          stroke-dasharray: 16 56;
          transition: stroke var(--transition) ease-in-out;
        }
        .ai-dot { fill: #ccc; opacity: 0.3; transition: fill var(--transition) ease; }
        .ai-btn-core {
          position: relative;
          z-index: 10;
          width: 200px;
          height: 54px;
          border-radius: 12px;
          background-color: #0f172a;
          color: #fff;
          border: 1px solid #1e293b;
          font-size: 14px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          cursor: pointer;
          transition: all var(--transition) ease;
          box-shadow: 0 0 30px -12px var(--light-1);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .ai-btn-core:hover { transform: scale(1.02); border-color: var(--accent-1); }
        .ai-btn-core .txt-1 { position: absolute; opacity: 1; transition: opacity 0.4s ease; }
        .ai-btn-core .txt-2 { position: absolute; opacity: 0; transition: opacity 0.4s ease; }
        .ai-wrapper:hover .ai-light-1, .ai-wrapper:hover .ai-light-2 { opacity: 0.7; }
        
        /* Animation States */
        .animating .ai-btn-core { border-color: var(--accent-1); animation: ai-pulse var(--duration) ease-in-out infinite; }
        .animating .txt-1 { opacity: 0; }
        .animating .txt-2 { opacity: 1; animation: ai-pulse-text var(--duration) ease-in-out infinite; }
        .animating .ai-dot { animation: ai-dot-opac calc(var(--duration) * 0.5) linear infinite; fill: var(--accent-1); }
        .animating .ai-line { animation: ai-dash var(--duration) ease-out infinite; stroke-width: 0.5; }
        .animating .ai-bg { filter: drop-shadow(0px 0px 4px var(--accent-1)); }

        @keyframes ai-pulse-text { 0%, 100% { text-shadow: 0 0 2px rgba(0,0,0,0); } 50% { text-shadow: 0 0 15px var(--accent-1); } }
        @keyframes ai-dot-opac { 0%, 100% { opacity: 0.1; } 20% { opacity: 1; } }
        @keyframes ai-pulse {
          0%, 100% { box-shadow: 0 0 20px var(--light-2); border-color: #1e293b; }
          50% { box-shadow: 0 0 50px 0px var(--light-1); border-color: var(--accent-1); }
        }
        @keyframes ai-dash {
          0% { stroke-dashoffset: 10; stroke: var(--accent-4); }
          50% { stroke-dashoffset: 88; stroke: var(--accent-1); }
          100% { stroke-dashoffset: 166; stroke: var(--accent-4); }
        }
      ` }} />

      {/* Hero Section */}
      <section className="bg-[#E6F7FF] py-20">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold text-[#0F172A] mb-6 tracking-tight">
            Connect with <span className="text-[#00CCFF]">Trinix Global</span>
          </h1>
          <p className="text-[#64748B] text-lg max-w-2xl mx-auto font-medium">
            Have questions about our training programs or infrastructure services? 
            Our team of security experts is ready to help you fortify your future.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div className="space-y-12">
              <div>
                <h2 className="font-headline text-3xl font-bold text-[#0F172A] mb-6">Get in Touch</h2>
                <p className="text-[#64748B] leading-relaxed mb-8">
                  Whether you're looking for corporate training or individual skill development, 
                  we're here to provide the guidance you need. Reach out through any of our 
                  channels below.
                </p>
              </div>

              <div className="grid gap-8">
                <div className="flex items-start gap-5">
                  <div className="bg-[#E6F7FF] p-4 rounded-2xl shrink-0">
                    <Mail className="w-6 h-6 text-[#00CCFF]" />
                  </div>
                  <div>
                    <h4 className="font-headline font-bold text-[#0F172A] text-lg mb-1">Email Us</h4>
                    <p className="text-[#64748B] font-medium">info@trinixglobal.com</p>
                    <p className="text-[#64748B] font-medium">support@trinixglobal.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="bg-[#E6F7FF] p-4 rounded-2xl shrink-0">
                    <Phone className="w-6 h-6 text-[#00CCFF]" />
                  </div>
                  <div>
                    <h4 className="font-headline font-bold text-[#0F172A] text-lg mb-1">Call Us</h4>
                    <p className="text-[#64748B] font-medium">+91 (800) 123-4567</p>
                    <p className="text-[#64748B] font-medium">Mon - Fri, 9:00 AM - 6:00 PM IST</p>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="bg-[#E6F7FF] p-4 rounded-2xl shrink-0">
                    <MapPin className="w-6 h-6 text-[#00CCFF]" />
                  </div>
                  <div>
                    <h4 className="font-headline font-bold text-[#0F172A] text-lg mb-1">Visit Us</h4>
                    <p className="text-[#64748B] font-medium">
                      Trinix Infosec Solutions (OPC)<br />
                      Digital Defense Hub, Sector 62<br />
                      Noida, Uttar Pradesh, India
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Support Badge */}
              <div className="bg-slate-50 border border-slate-100 p-8 rounded-[2rem] flex items-center gap-6">
                <div className="bg-white p-3 rounded-xl shadow-sm">
                  <Clock className="w-6 h-6 text-[#00CCFF]" />
                </div>
                <div>
                  <p className="text-[#0F172A] font-bold text-sm">Typical Response Time</p>
                  <p className="text-[#64748B] text-xs font-medium">Within 24 business hours</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <Card className="border-none shadow-2xl shadow-blue-900/10 rounded-[2.5rem] overflow-hidden">
                <CardContent className="p-10 md:p-12">
                  <div className="flex items-center gap-3 mb-8">
                    <MessageSquare className="w-5 h-5 text-[#00CCFF]" />
                    <h3 className="font-headline text-2xl font-bold text-[#0F172A]">Send a Message</h3>
                  </div>
                  
                  <form onSubmit={handleFormSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-[#64748B] uppercase tracking-widest ml-1">Full Name</label>
                        <Input placeholder="John Doe" className="h-12 border-slate-200 focus:border-[#00CCFF] rounded-xl" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-[#64748B] uppercase tracking-widest ml-1">Email Address</label>
                        <Input type="email" placeholder="john@example.com" className="h-12 border-slate-200 focus:border-[#00CCFF] rounded-xl" />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-[#64748B] uppercase tracking-widest ml-1">Subject</label>
                      <Input placeholder="Inquiry about SOC Training" className="h-12 border-slate-200 focus:border-[#00CCFF] rounded-xl" />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-[#64748B] uppercase tracking-widest ml-1">Your Message</label>
                      <Textarea placeholder="How can we help you?" className="min-h-[120px] border-slate-200 focus:border-[#00CCFF] rounded-xl resize-none" />
                    </div>

                    {/* Animated AI-Style Button */}
                    <div className={`ai-wrapper ${isSubmitting ? 'animating' : ''}`}>
                      <div className="ai-light-1" />
                      <div className="ai-light-2" />
                      <button type="submit" className="ai-btn-core">
                        <span className="txt-1">Send Message</span>
                        <span className="txt-2">Connecting...</span>
                      </button>
                      <svg className="ai-bg" xmlns="http://www.w3.org/2000/svg" viewBox="70 70 160 160" width={300} height={300}>
                        <line className="ai-line-bg" x1={150} y1="143.58" x2={150} y2="97.31" />
                        <line className="ai-line-bg" x1="157.98" y1="143.58" x2="157.98" y2="112.08" />
                        <line className="ai-line-bg" x1="142.02" y1="143.58" x2="142.02" y2="118.08" />
                        <line className="ai-line-bg" x1="130.05" y1="143.58" x2="130.05" y2="133.79" />
                        <line className="ai-line-bg" x1="138.03" y1="143.58" x2="138.03" y2="131.83" />
                        <line className="ai-line-bg" x1="146.01" y1="143.58" x2="146.01" y2="129.15" />
                        <line className="ai-line-bg" x1="153.99" y1="143.58" x2="153.99" y2="129.15" />
                        <line className="ai-line-bg" x1="161.97" y1="143.58" x2="161.97" y2="131.83" />
                        <line className="ai-line-bg" x1="169.95" y1="143.58" x2="169.95" y2="133.79" />
                        <path className="ai-line-bg" d="M126.06,143.58v-10.37c0-.72-.29-1.41-.8-1.92l-4.28-4.28c-.51-.51-.8-1.2-.8-1.92v-12.37" />
                        <path className="ai-line-bg" d="M165.96,143.58v-18.37c0-.72.29-1.41.8-1.92l4.28-4.28c.51-.51.8-1.2.8-1.92v-14.37" />
                        <path className="ai-line-bg" d="M173.94,143.58v-10.37c0-.72.29-1.41.8-1.92l4.28-4.28c.51-.51.8-1.2.8-1.92v-10.69" />
                        <path className="ai-line-bg" d="M134.04,143.58v-20.37c0-.72-.29-1.41-.8-1.92l-4.28-4.28c-.51-.51-.8-1.2-.8-1.92v-9.37" />
                        <line className="ai-line-bg" x1="176.04" y1={150} x2="217.32" y2={150} />
                        <path className="ai-line-bg" d="M176.04,153.99h13.37c.72,0,1.41.29,1.92.8l4.28,4.28c.51.51,1.2.8,1.92.8h14.37" />
                        <path className="ai-line-bg" d="M176.04,146.01h15.37c.72,0,1.41-.29,1.92-.8l4.28-4.28c.51-.51,1.2-.8,1.92-.8h9.37" />
                        <line className="ai-line-bg" x1="123.96" y1={150} x2="82.68" y2={150} />
                        <path className="ai-line-bg" d="M123.96,146.01h-13.37c-.72,0-1.41-.29-1.92-.8l-4.28-4.28c-.51-.51-1.2-.8-1.92-.8h-14.37" />
                        <path className="ai-line-bg" d="M123.96,153.99h-15.37c-.72,0-1.41.29-1.92.8l-4.28,4.28c-.51.51-1.2.8-1.92.8h-9.37" />
                        <line className="ai-line-bg" x1={150} y1="156.42" x2={150} y2="202.69" />
                        <line className="ai-line-bg" x1="142.02" y1="156.42" x2="142.02" y2="187.92" />
                        <line className="ai-line-bg" x1="157.98" y1="156.42" x2="157.98" y2="181.92" />
                        <line className="ai-line-bg" x1="169.95" y1="156.42" x2="169.95" y2="166.21" />
                        <line className="ai-line-bg" x1="161.97" y1="156.42" x2="161.97" y2="168.17" />
                        <line className="ai-line-bg" x1="153.99" y1="156.42" x2="153.99" y2="170.85" />
                        <line className="ai-line-bg" x1="146.01" y1="156.42" x2="146.01" y2="170.85" />
                        <line className="ai-line-bg" x1="138.03" y1="156.42" x2="138.03" y2="168.17" />
                        <line className="ai-line-bg" x1="130.05" y1="156.42" x2="130.05" y2="166.21" />
                        <path className="ai-line-bg" d="M173.94,156.42v10.37c0,.72.29,1.41.8,1.92l4.28,4.28c.51.51.8,1.2.8,1.92v12.37" />
                        <path className="ai-line-bg" d="M134.04,156.42v18.37c0,.72-.29,1.41-.8,1.92l-4.28,4.28c-.51.51-.8,1.2-.8,1.92v14.37" />
                        <path className="ai-line-bg" d="M126.06,156.42v10.37c0,.72-.29,1.41-.8,1.92l-4.28,4.28c-.51.51-.8,1.2-.8,1.92v10.69" />
                        <path className="ai-line-bg" d="M165.96,156.42v20.37c0,.72.29,1.41.8,1.92l4.28,4.28c.51.51.8,1.2.8,1.92v9.37" />
                        
                        {/* Animated Lines */}
                        <line className="ai-line" x1={150} y1="143.58" x2={150} y2="97.31" />
                        <line className="ai-line" x1="157.98" y1="143.58" x2="157.98" y2="112.08" />
                        <line className="ai-line" x1="142.02" y1="143.58" x2="142.02" y2="118.08" />
                        <line className="ai-line" x1="176.04" y1={150} x2="217.32" y2={150} />
                        <line className="ai-line" x1="123.96" y1={150} x2="82.68" y2={150} />
                        <line className="ai-line" x1={150} y1="156.42" x2={150} y2="202.69" />

                        {/* Animated Dots */}
                        <circle className="ai-dot" cx={150} cy="96.13" r="1.17" />
                        <circle className="ai-dot" cx="157.98" cy="110.91" r="1.17" />
                        <circle className="ai-dot" cx="142.02" cy="116.91" r="1.17" />
                        <circle className="ai-dot" cx="218.49" cy={150} r="1.17" />
                        <circle className="ai-dot" cx="81.51" cy={150} r="1.17" />
                        <circle className="ai-dot" cx={150} cy="203.87" r="1.17" />
                      </svg>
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

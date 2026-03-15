'use client';

import { Mail, Phone, MapPin, Send, MessageSquare, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";

export default function ContactPage() {
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
  };

  return (
    <div className="min-h-screen bg-white">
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
                      <Textarea placeholder="How can we help you?" className="min-h-[150px] border-slate-200 focus:border-[#00CCFF] rounded-xl resize-none" />
                    </div>

                    <Button type="submit" className="w-full h-14 bg-[#00CCFF] hover:bg-[#00B8E6] text-white font-bold uppercase tracking-widest text-[11px] rounded-xl flex items-center gap-2">
                      Send Message <Send className="w-4 h-4" />
                    </Button>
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

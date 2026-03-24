'use client';

import { Cookie } from "lucide-react";

export default function CookiePolicyPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-[#0F172A] py-20 text-center">
        <div className="container mx-auto px-4">
          <div className="bg-[#00CCFF]/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Cookie className="w-8 h-8 text-[#00CCFF]" />
          </div>
          <h1 className="font-headline text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight">
            Cookie <span className="text-[#00CCFF]">Policy</span>
          </h1>
          <p className="text-slate-400 text-sm md:text-lg max-w-2xl mx-auto uppercase tracking-widest font-medium">
            How we use cookies to enhance your experience
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="prose prose-slate prose-lg max-w-none space-y-12">
            <div>
              <h2 className="font-headline text-2xl font-bold text-[#0F172A] mb-4">What Are Cookies?</h2>
              <p className="text-slate-600 leading-relaxed">
                Cookies are small text files stored on your device when you visit a website. They help the website recognize your device and store some information about your preferences or past actions.
              </p>
            </div>

            <div>
              <h2 className="font-headline text-2xl font-bold text-[#0F172A] mb-4">Types of Cookies We Use</h2>
              <div className="space-y-6">
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  <h3 className="font-bold text-[#0F172A] mb-2">Essential Cookies</h3>
                  <p className="text-sm text-slate-600">These are required for the website to function, such as maintaining your login session or lab portal access.</p>
                </div>
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  <h3 className="font-bold text-[#0F172A] mb-2">Performance Cookies</h3>
                  <p className="text-sm text-slate-600">These allow us to count visits and traffic sources so we can measure and improve the performance of our site.</p>
                </div>
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  <h3 className="font-bold text-[#0F172A] mb-2">Functionality Cookies</h3>
                  <p className="text-sm text-slate-600">These enable the website to provide enhanced functionality and personalization, like remembering your language preference.</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-headline text-2xl font-bold text-[#0F172A] mb-4">Managing Cookies</h2>
              <p className="text-slate-600 leading-relaxed">
                Most web browsers allow you to control cookies through their settings. However, if you limit the ability of websites to set cookies, you may worsen your overall user experience, as it will no longer be personalized to you.
              </p>
            </div>

            <div>
              <h2 className="font-headline text-2xl font-bold text-[#0F172A] mb-4">Updates to This Policy</h2>
              <p className="text-slate-600 leading-relaxed">
                We may update this Cookie Policy from time to time. Please check back regularly to stay informed about our use of cookies and related technologies.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

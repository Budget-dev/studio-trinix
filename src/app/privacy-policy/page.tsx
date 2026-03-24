'use client';

import { Shield } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-[#0F172A] py-20 text-center">
        <div className="container mx-auto px-4">
          <div className="bg-[#00CCFF]/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Shield className="w-8 h-8 text-[#00CCFF]" />
          </div>
          <h1 className="font-headline text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight">
            Privacy <span className="text-[#00CCFF]">Policy</span>
          </h1>
          <p className="text-slate-400 text-sm md:text-lg max-w-2xl mx-auto uppercase tracking-widest font-medium">
            How we protect your data at Trinix Global
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="prose prose-slate prose-lg max-w-none space-y-12">
            <div>
              <h2 className="font-headline text-2xl font-bold text-[#0F172A] mb-4">1. Introduction</h2>
              <p className="text-slate-600 leading-relaxed">
                At Trinix Infosec Solutions (OPC), we respect your privacy and are committed to protecting your personal data. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website or enroll in our training programs.
              </p>
            </div>

            <div>
              <h2 className="font-headline text-2xl font-bold text-[#0F172A] mb-4">2. Information We Collect</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                We may collect personal identification information in various ways, including:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-slate-600">
                <li>Contact information (Name, Email, Phone Number)</li>
                <li>Professional details for enrollment</li>
                <li>Technical data (IP address, browser type, usage patterns)</li>
                <li>Billing information for paid services</li>
              </ul>
            </div>

            <div>
              <h2 className="font-headline text-2xl font-bold text-[#0F172A] mb-4">3. How We Use Your Data</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Your data helps us provide a better experience. We use it to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-slate-600">
                <li>Process training enrollments and certifications</li>
                <li>Communicate regarding inquiries and support</li>
                <li>Improve our website performance and infrastructure</li>
                <li>Ensure the security of our platform</li>
              </ul>
            </div>

            <div>
              <h2 className="font-headline text-2xl font-bold text-[#0F172A] mb-4">4. Data Security</h2>
              <p className="text-slate-600 leading-relaxed">
                As a cybersecurity firm, security is our priority. We implement high-grade encryption, secure server environments (Tier-IV), and strict access controls to protect your data from unauthorized access or breach.
              </p>
            </div>

            <div>
              <h2 className="font-headline text-2xl font-bold text-[#0F172A] mb-4">5. Third-Party Sharing</h2>
              <p className="text-slate-600 leading-relaxed">
                We do not sell your personal data. We only share information with trusted partners (like payment processors or cloud infrastructure providers) strictly as required to deliver our services.
              </p>
            </div>

            <div>
              <h2 className="font-headline text-2xl font-bold text-[#0F172A] mb-4">6. Contact Us</h2>
              <p className="text-slate-600 leading-relaxed">
                If you have any questions about this Privacy Policy, please contact our data protection officer at <span className="font-bold text-[#0F172A]">info@trinixglobal.com</span>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

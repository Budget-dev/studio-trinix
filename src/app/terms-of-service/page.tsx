'use client';

import { FileText } from "lucide-react";

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-[#0F172A] py-20 text-center">
        <div className="container mx-auto px-4">
          <div className="bg-[#00CCFF]/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <FileText className="w-8 h-8 text-[#00CCFF]" />
          </div>
          <h1 className="font-headline text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight">
            Terms of <span className="text-[#00CCFF]">Service</span>
          </h1>
          <p className="text-slate-400 text-sm md:text-lg max-w-2xl mx-auto uppercase tracking-widest font-medium">
            Agreement for using Trinix Global services
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="prose prose-slate prose-lg max-w-none space-y-12">
            <div>
              <h2 className="font-headline text-2xl font-bold text-[#0F172A] mb-4">1. Acceptance of Terms</h2>
              <p className="text-slate-600 leading-relaxed">
                By accessing our website or using our services, you agree to comply with and be bound by these Terms of Service. If you do not agree, please refrain from using our platform.
              </p>
            </div>

            <div>
              <h2 className="font-headline text-2xl font-bold text-[#0F172A] mb-4">2. Intellectual Property</h2>
              <p className="text-slate-600 leading-relaxed">
                All training materials, curriculum content, lab configurations, and technical documentation provided by Trinix Global are protected by intellectual property laws. Unauthorized reproduction or distribution is strictly prohibited.
              </p>
            </div>

            <div>
              <h2 className="font-headline text-2xl font-bold text-[#0F172A] mb-4">3. Use of Labs & Infrastructure</h2>
              <p className="text-slate-600 leading-relaxed">
                Our "Lab as a Service" and VPS environments are provided for educational and legitimate business research only. Users are forbidden from using our infrastructure for malicious activities, illegal hacking, or DDoS attacks. Violation will lead to immediate termination of service and potential legal action.
              </p>
            </div>

            <div>
              <h2 className="font-headline text-2xl font-bold text-[#0F172A] mb-4">4. Enrollment and Payments</h2>
              <p className="text-slate-600 leading-relaxed">
                Fees for training programs must be paid according to the schedule provided at the time of enrollment. Access to certifications and advanced modules is contingent upon full payment.
              </p>
            </div>

            <div>
              <h2 className="font-headline text-2xl font-bold text-[#0F172A] mb-4">5. Limitation of Liability</h2>
              <p className="text-slate-600 leading-relaxed">
                Trinix Global provides training and infrastructure "as-is". While we strive for excellence, we are not liable for any direct or indirect losses resulting from the use of our skills or systems in real-world scenarios.
              </p>
            </div>

            <div>
              <h2 className="font-headline text-2xl font-bold text-[#0F172A] mb-4">6. Modifications</h2>
              <p className="text-slate-600 leading-relaxed">
                We reserve the right to modify these terms at any time. Significant changes will be communicated via email or website notification.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import Link from "next/link"
import { Shield } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-100 py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-[#00CCFF] w-8 h-8 rounded-lg flex items-center justify-center shadow-lg shadow-[#00CCFF]/20 group-hover:scale-110 transition-transform">
                <Shield className="text-white w-5 h-5 fill-white/20" />
              </div>
              <div className="flex items-center gap-1 leading-none">
                <span className="font-headline text-sm font-bold text-[#1A1A1A]">TRINIX</span>
                <span className="font-headline text-sm font-bold text-[#00CCFF]">GLOBAL</span>
              </div>
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed max-sm:text-justify max-w-sm">
              Empowering the next generation of cybersecurity experts and building a resilient digital world through expert training and mission-critical infrastructure.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="font-headline text-sm font-bold text-[#1A1A1A] mb-6 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-slate-400 hover:text-[#00CCFF] text-xs font-medium transition-colors">Our Story</Link></li>
              <li><Link href="/about" className="text-slate-400 hover:text-[#00CCFF] text-xs font-medium transition-colors">Our Mission</Link></li>
              <li><Link href="/courses" className="text-slate-400 hover:text-[#00CCFF] text-xs font-medium transition-colors">Trainings</Link></li>
              <li><Link href="/contact" className="text-slate-400 hover:text-[#00CCFF] text-xs font-medium transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="md:col-span-4">
            <h4 className="font-headline text-sm font-bold text-[#1A1A1A] mb-6 uppercase tracking-wider">Legal</h4>
            <ul className="space-y-4">
              <li><Link href="/privacy-policy" className="text-slate-400 hover:text-[#00CCFF] text-xs font-medium transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service" className="text-slate-400 hover:text-[#00CCFF] text-xs font-medium transition-colors">Terms of Service</Link></li>
              <li><Link href="/cookie-policy" className="text-slate-400 hover:text-[#00CCFF] text-xs font-medium transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-200">
          <p className="text-slate-400 text-[10px] font-medium uppercase tracking-widest text-center">
            © {new Date().getFullYear()} Trinix Infosec Solutions (OPC). All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

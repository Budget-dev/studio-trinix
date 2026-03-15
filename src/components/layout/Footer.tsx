
import Link from "next/link"
import { Shield, ShieldCheck } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 py-8">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-[#00CCFF] w-6 h-6 rounded-sm flex items-center justify-center">
            <span className="text-white font-bold text-sm">T</span>
          </div>
          <div className="flex items-center gap-1 leading-none">
            <span className="font-headline text-sm font-bold text-[#1A1A1A]">TRINIX</span>
            <span className="font-headline text-sm font-bold text-[#00CCFF]">GLOBAL</span>
          </div>
        </Link>
        
        <p className="text-slate-400 text-[11px] font-medium uppercase tracking-widest">
          © {new Date().getFullYear()} Trinix Infosec Solutions (OPC). All Rights Reserved.
        </p>

        <div className="flex items-center gap-4 text-slate-300">
          <Shield className="w-4 h-4" />
          <ShieldCheck className="w-4 h-4" />
          <div className="h-4 w-[1px] bg-slate-200" />
          <span className="text-[10px] font-bold text-[#1A1A1A] tracking-wider">SECURE</span>
        </div>
      </div>
    </footer>
  )
}

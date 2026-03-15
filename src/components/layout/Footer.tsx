
import Link from "next/link"
import { Shield, Github, Twitter, Linkedin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Shield className="w-6 h-6 text-primary" />
              <span className="font-headline text-lg font-bold">Trinix CyberAcademy</span>
            </Link>
            <p className="text-sm text-secondary-foreground/70 leading-relaxed">
              Empowering the next generation of security professionals with industry-leading training and hands-on laboratory experience.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="hover:text-primary transition-colors"><Twitter className="w-5 h-5" /></Link>
              <Link href="#" className="hover:text-primary transition-colors"><Linkedin className="w-5 h-5" /></Link>
              <Link href="#" className="hover:text-primary transition-colors"><Github className="w-5 h-5" /></Link>
            </div>
          </div>
          
          <div>
            <h4 className="font-headline font-semibold mb-4">Learn</h4>
            <ul className="space-y-2 text-sm text-secondary-foreground/70">
              <li><Link href="/courses" className="hover:text-primary transition-colors">Course Catalog</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Learning Paths</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Certifications</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Corporate Training</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-headline font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-secondary-foreground/70">
              <li><Link href="#" className="hover:text-primary transition-colors">Help Center</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Community Forum</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">System Status</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-headline font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-secondary-foreground/70">
              <li><Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Ethics Guidelines</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 mt-12 pt-8 text-center text-xs text-secondary-foreground/50">
          <p>© {new Date().getFullYear()} Trinix CyberAcademy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

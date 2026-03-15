import { Server, Shield, FlaskConical, ChevronRight } from "lucide-react"
import Link from "next/link"

const SERVICES = [
  {
    title: "Secure VPS Hosting",
    description: "High-performance virtual private servers with built-in DDoS protection and 99.9% uptime for your critical applications.",
    icon: Server,
    linkText: "View Pricing",
    href: "/services#vps"
  },
  {
    title: "Managed SOC",
    description: "24/7 Security Operations Center monitoring, threat hunting, and incident response to keep your business resilient.",
    icon: Shield,
    linkText: "Learn More",
    href: "/services#soc"
  },
  {
    title: "Advanced Lab Access",
    description: "Virtual labs for vulnerability research and security testing in a controlled, isolated environment.",
    icon: FlaskConical,
    linkText: "Book a Demo",
    href: "/services#lab"
  }
]

export function Services() {
  return (
    <section className="bg-slate-50 py-24 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-[#0F172A] mb-6">
            Expert Cybersecurity Services
          </h2>
          <p className="text-[#64748B] text-base md:text-lg leading-relaxed font-medium">
            Providing mission-critical infrastructure and surveillance to protect your digital assets in a volatile landscape.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {SERVICES.map((service, index) => (
            <div 
              key={index} 
              className="group p-10 rounded-[2.5rem] bg-white border-2 border-slate-100 shadow-xl shadow-blue-900/5 hover:border-[#00CCFF]/30 transition-all duration-300 flex flex-col items-start"
            >
              <div className="bg-[#E6F7FF] p-4 rounded-2xl mb-8 group-hover:bg-[#00CCFF] transition-colors duration-300">
                <service.icon className="w-8 h-8 text-[#00CCFF] group-hover:text-white" />
              </div>
              
              <h3 className="font-headline text-2xl font-bold text-[#0F172A] mb-4">
                {service.title}
              </h3>
              
              <p className="text-[#64748B] text-sm leading-relaxed mb-10 flex-grow">
                {service.description}
              </p>
              
              <Link 
                href={service.href}
                className="inline-flex items-center text-[#00CCFF] font-bold text-[11px] uppercase tracking-widest hover:translate-x-1 transition-transform"
              >
                {service.linkText}
                <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

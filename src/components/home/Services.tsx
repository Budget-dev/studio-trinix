import { Server, Shield, FlaskConical, ChevronRight } from "lucide-react"
import Link from "next/link"

const SERVICES = [
  {
    title: "Secure VPS Hosting",
    description: "High-performance virtual private servers with built-in DDoS protection and 99.9% uptime for your critical applications.",
    icon: Server,
    linkText: "View Pricing",
    href: "#"
  },
  {
    title: "Managed SOC",
    description: "24/7 Security Operations Center monitoring, threat hunting, and incident response to keep your business resilient.",
    icon: Shield,
    linkText: "Learn More",
    href: "#"
  },
  {
    title: "Advanced Lab Access",
    description: "Virtual labs for vulnerability research and security testing in a controlled, isolated environment.",
    icon: FlaskConical,
    linkText: "Book a Demo",
    href: "#"
  }
]

export function Services() {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-[#0F172A] mb-4">
            Expert Cybersecurity Services
          </h2>
          <p className="text-[#64748B] text-sm md:text-base leading-relaxed">
            Providing mission-critical infrastructure and surveillance to protect your digital assets in a volatile landscape.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <div 
              key={index} 
              className="p-8 rounded-[1.5rem] border border-slate-100 bg-white shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col items-start"
            >
              <div className="bg-[#E6F7FF] p-3.5 rounded-xl mb-6">
                <service.icon className="w-6 h-6 text-[#00CCFF]" />
              </div>
              
              <h3 className="font-headline text-xl font-bold text-[#0F172A] mb-4">
                {service.title}
              </h3>
              
              <p className="text-[#64748B] text-sm leading-relaxed mb-8 flex-grow">
                {service.description}
              </p>
              
              <Link 
                href={service.href}
                className="inline-flex items-center text-[#00CCFF] font-bold text-xs uppercase tracking-widest hover:translate-x-1 transition-transform"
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

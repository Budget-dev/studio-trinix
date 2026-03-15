import { Server, Shield, FlaskConical, ChevronRight } from "lucide-react"
import Link from "next/link"

const SERVICES = [
  {
    title: "Secure VPS Hosting",
    description: "High-performance virtual private servers with built-in DDoS protection and 99.9% uptime for your critical applications.",
    icon: Server,
    linkText: "View Pricing",
    href: "/services#vps",
    pricing: "$49",
    features: ["NVMe SSD Storage", "DDoS Protection", "99.9% Uptime SLA"]
  },
  {
    title: "Managed SOC",
    description: "24/7 Security Operations Center monitoring, threat hunting, and incident response to keep your business resilient.",
    icon: Shield,
    linkText: "Learn More",
    href: "/services#soc",
    pricing: "Custom",
    features: ["24/7 Monitoring", "Threat Intelligence", "Incident Response"]
  },
  {
    title: "Advanced Lab Access",
    description: "Virtual labs for vulnerability research and security testing in a controlled, isolated environment.",
    icon: FlaskConical,
    linkText: "Book a Demo",
    href: "/services#lab",
    pricing: "$29",
    features: ["Sandbox Environment", "Vuln Research Tools", "Isolated Network"]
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
            <div key={index} className="service-plan group">
              <div className="inner">
                <span className="pricing">
                  <span>
                    {service.pricing} <small>{service.pricing.includes('$') ? '/ m' : ''}</small>
                  </span>
                </span>
                <p className="title">{service.title}</p>
                <p className="info">{service.description}</p>
                <ul className="features">
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex}>
                      <span className="icon">
                        <svg height={24} width={24} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path d="M0 0h24v24H0z" fill="none" />
                          <path fill="currentColor" d="M10 15.172l9.192-9.193 1.415 1.414L10 18l-6.364-6.364 1.414-1.414z" />
                        </svg>
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="action">
                  <Link className="plan-button" href={service.href}>
                    {service.linkText}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

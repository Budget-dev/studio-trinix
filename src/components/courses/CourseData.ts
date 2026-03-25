
export type Course = {
  id: string;
  title: string;
  description: string;
  href: string;
  image: string;
  hint: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  category: string;
}

export const ALL_COURSES: Course[] = [
  {
    id: "soc-analyst",
    title: "SOC Analyst Training",
    description: "From Zero to Operational Readiness in 60 Days. Master Enterprise SIEM tools and incident response.",
    href: "/trainings/soc-analyst",
    image: "https://ramsinfosolutions.com/wp-content/uploads/2025/09/SOC-Analyst-training.jpg",
    hint: "cybersecurity monitoring",
    level: 'Beginner',
    duration: '60 Days',
    category: 'Operations'
  },
  {
    id: "soc-admin",
    title: "SOC Administration",
    description: "Strategic Management for Enterprise Security Operations. Built for future C-Suite leaders.",
    href: "/trainings/soc-admin",
    image: "https://ramsinfosolutions.com/wp-content/uploads/2025/09/SOC-Analyst.avif",
    hint: "security management",
    level: 'Advanced',
    duration: '45 Days',
    category: 'Operations'
  },
  {
    id: "qradar",
    title: "IBM QRadar SIEM",
    description: "Master the world's most powerful SIEM platform. Deep dive into AQL and enterprise rule engineering.",
    href: "/trainings/qradar",
    image: "https://ramsinfosolutions.com/wp-content/uploads/2025/09/ai-cybersecurity.jpg",
    hint: "data analytics",
    level: 'Intermediate',
    duration: '8 Weeks',
    category: 'SIEM Systems'
  },
  {
    id: "splunk",
    title: "Splunk Elite",
    description: "Data-driven defense for the modern enterprise. Master Search Processing Language (SPL) and Dashboards.",
    href: "/trainings/splunk",
    image: "https://ramsinfosolutions.com/wp-content/uploads/2025/09/slider_bg2-1.jpg",
    hint: "big data",
    level: 'Intermediate',
    duration: '8 Weeks',
    category: 'SIEM Systems'
  },
  {
    id: "sentinel",
    title: "Microsoft Sentinel",
    description: "Scalable, Cloud-Native Intelligence for Next-Gen Defenders. Master KQL and cloud automation.",
    href: "/trainings/sentinel",
    image: "https://ramsinfosolutions.com/wp-content/uploads/2025/09/ai-cybersecurity.jpg",
    hint: "cloud security",
    level: 'Intermediate',
    duration: '6 Weeks',
    category: 'SIEM Systems'
  },
  {
    id: "wazuh",
    title: "Wazuh Open Source",
    description: "Enterprise-Grade Defense with Open-Source Flexibility. Engineer custom XML decoders and response.",
    href: "/trainings/wazuh",
    image: "https://picsum.photos/seed/wazuh/600/400",
    hint: "open source",
    level: 'Beginner',
    duration: '4 Weeks',
    category: 'SIEM Systems'
  },
  {
    id: "cyberark-pam",
    title: "CyberArk PAM",
    description: "Protect the keys to your kingdom. Secure high-value credentials across hybrid-cloud environments.",
    href: "/trainings/cyberark-pam",
    image: "https://picsum.photos/seed/cyberark1/600/400",
    hint: "identity security",
    level: 'Advanced',
    duration: '8 Weeks',
    category: 'Identity & Endpoint'
  },
  {
    id: "cyberark-epm",
    title: "CyberArk EPM",
    description: "Eliminate administrative risk at the endpoint. Stop threats at the source with least privilege.",
    href: "/trainings/cyberark-epm",
    image: "https://picsum.photos/seed/cyberark2/600/400",
    hint: "endpoint defense",
    level: 'Intermediate',
    duration: '6 Weeks',
    category: 'Identity & Endpoint'
  },
  {
    id: "beyondtrust-pam",
    title: "BeyondTrust PAM",
    description: "Secure access for the modern distributed enterprise. Architect agentless remote access.",
    href: "/trainings/beyondtrust-pam",
    image: "https://picsum.photos/seed/bt1/600/400",
    hint: "remote access",
    level: 'Advanced',
    duration: '8 Weeks',
    category: 'Identity & Endpoint'
  },
  {
    id: "beyondtrust-epm",
    title: "BeyondTrust EPM",
    description: "Eliminate local admin rights everywhere. Professional multi-OS privilege management.",
    href: "/trainings/beyondtrust-epm",
    image: "https://picsum.photos/seed/bt2/600/400",
    hint: "privilege management",
    level: 'Intermediate',
    duration: '6 Weeks',
    category: 'Identity & Endpoint'
  },
  {
    id: "defender",
    title: "Microsoft Defender",
    description: "Advanced Endpoint Detection & Response (EDR) Mastery. Stop threats across the modern fleet.",
    href: "/trainings/defender",
    image: "https://picsum.photos/seed/defender/600/400",
    hint: "microsoft security",
    level: 'Intermediate',
    duration: '6 Weeks',
    category: 'Identity & Endpoint'
  }
];

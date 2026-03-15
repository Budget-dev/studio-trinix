
export type Course = {
  id: string;
  title: string;
  description: string;
  instructor: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  thumbnail: string;
  category: string;
  enrolled?: boolean;
  progress?: number;
}

export const COURSES: Course[] = [
  {
    id: 'eth-hack-101',
    title: 'Ethical Hacking Foundations',
    description: 'Learn the mindset and techniques used by white-hat hackers to identify vulnerabilities and secure systems.',
    instructor: 'Dr. Sarah Vance',
    level: 'Beginner',
    duration: '12 Weeks',
    thumbnail: 'https://picsum.photos/seed/hack/600/400',
    category: 'Offensive Security',
    enrolled: true,
    progress: 45
  },
  {
    id: 'net-sec-202',
    title: 'Advanced Network Defense',
    description: 'Master enterprise-level firewall configuration, intrusion detection systems, and secure network architecture.',
    instructor: 'Mark Thompson',
    level: 'Intermediate',
    duration: '10 Weeks',
    thumbnail: 'https://picsum.photos/seed/net/600/400',
    category: 'Defensive Security',
    enrolled: true,
    progress: 10
  },
  {
    id: 'cloud-sec-303',
    title: 'Cloud Security Architecture',
    description: 'Protecting cloud infrastructure across AWS, Azure, and GCP. Compliance, IAM, and serverless security.',
    instructor: 'Elena Rodriguez',
    level: 'Advanced',
    duration: '8 Weeks',
    thumbnail: 'https://picsum.photos/seed/cloud/600/400',
    category: 'Cloud Security',
    enrolled: false
  },
  {
    id: 'df-incident-404',
    title: 'Incident Response & Forensics',
    description: 'Discover how to investigate breaches, recover digital evidence, and contain active cyber threats.',
    instructor: 'Sarah Vance',
    level: 'Intermediate',
    duration: '14 Weeks',
    thumbnail: 'https://picsum.photos/seed/foren/600/400',
    category: 'Digital Forensics',
    enrolled: false
  }
];

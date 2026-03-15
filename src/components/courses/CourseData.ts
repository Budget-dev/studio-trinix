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
    id: 'eth-hack-mastery',
    title: 'Ethical Hacking Mastery',
    description: 'Foundations to Advanced Exploits',
    instructor: 'Dr. Sarah Vance',
    level: 'Beginner',
    duration: '12 Weeks',
    thumbnail: 'https://picsum.photos/seed/hackmastery/600/400',
    category: 'Offensive Security',
  },
  {
    id: 'net-def-arch',
    title: 'Network Defense Architect',
    description: 'Securing Infrastructure',
    instructor: 'Mark Thompson',
    level: 'Intermediate',
    duration: '10 Weeks',
    thumbnail: 'https://picsum.photos/seed/netarch/600/400',
    category: 'Defensive Security',
  },
  {
    id: 'cloud-sec-assoc',
    title: 'Cloud Security Associate',
    description: 'AWS & Azure Protection',
    instructor: 'Elena Rodriguez',
    level: 'Advanced',
    duration: '8 Weeks',
    thumbnail: 'https://picsum.photos/seed/cloudassoc/600/400',
    category: 'Cloud Security',
  },
  {
    id: 'inc-resp-pro',
    title: 'Incident Responder Pro',
    description: 'Crisis Management',
    instructor: 'Sarah Vance',
    level: 'Intermediate',
    duration: '14 Weeks',
    thumbnail: 'https://picsum.photos/seed/incpro/600/400',
    category: 'Digital Forensics',
  }
];

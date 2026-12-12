/** Single source of truth for personal facts. Every value comes from the resume or the uploaded certificates. */
export const profile = {
  name: 'Anuj Singh',
  email: 'anujs784001@gmail.com',
  location: 'Jabalpur, MP, India',
  college: 'PDPM IIITDM Jabalpur',
  resumeUrl: '/docs/Anuj_Singh_Resume.pdf',
  links: {
    linkedin: 'https://linkedin.com/in/anujsingh007009',
    github: 'https://github.com/Anujs-hub',
    leetcode: 'https://leetcode.com/u/anuj1818',
    codeforces: 'https://codeforces.com/profile/anujdevelopertecky',
  },
} as const

export interface Stat { value: number; suffix?: string; decimals?: number; label: string; note: string }

export const stats: Stat[] = [
  { value: 300, suffix: '+', label: 'LeetCode problems', note: 'Solved' },
  { value: 1273, label: 'Codeforces rating', note: 'Current' },
  { value: 220, label: 'Automated tests', note: 'Passing in PolicyPulse' },
  { value: 8.2, decimals: 1, label: 'CPI / 10', note: 'B.Tech ECE' },
  { value: 96.6, suffix: '%', decimals: 1, label: 'Class XII', note: 'UP Board State Rank 5' },
]

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'process', label: 'Process' },
  { id: 'journey', label: 'Journey' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
] as const

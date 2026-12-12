export interface Milestone {
  when: string
  title: string
  place: string
  detail: string
  kind: 'education' | 'learning' | 'recognition'
}

/** Dated, verifiable milestones only (resume + certificates). */
export const journey: Milestone[] = [
  { when: '2022 – 2024', kind: 'education', title: 'UP Board Secondary Education', place: 'Uttar Pradesh, India', detail: 'Class X: 94.3%. Class XII: 96.6% with State Rank 5 in the UP Board merit list.' },
  { when: 'After Class XII', kind: 'education', title: 'JEE Main & JEE Advanced', place: 'National entrance exams', detail: 'Qualified both, leading to admission at PDPM IIITDM Jabalpur.' },
  { when: 'First year', kind: 'education', title: 'Branch migration to ECE', place: 'PDPM IIITDM Jabalpur', detail: 'Awarded merit-based migration from Mechanical Engineering to Electronics & Communication Engineering for outstanding first-year academic performance.' },
  { when: 'Dec 21, 2024', kind: 'learning', title: 'Product Analytics Workshop', place: 'Product Space', detail: 'Active participation in the live “Analytics for Product Managers” workshop.' },
  { when: 'Jan – Jul 2025', kind: 'learning', title: 'Python, C++ and SQL Bootcamps', place: 'LetsUpgrade × NSDC × GDG MAD', detail: 'Completed C++ (Jan), Python (May) and SQL (Jun–Jul) bootcamps; certificates issued Jul 2, 2025.' },
  { when: 'Jul 2025', kind: 'learning', title: 'AWS S3 Basics and Data Analysis', place: 'Coursera · Udemy', detail: 'Coursera Project Network certificate (Jul 7) and Udemy “Master in Data Analysis and Analytics” (Jul 17).' },
  { when: '2025', kind: 'recognition', title: 'Bharatiya Antariksh Hackathon 2025', place: 'ISRO × Hack2Skill', detail: 'Submitted an idea and received a Certificate of Acknowledgement.' },
  { when: 'Jan – Apr 2026', kind: 'learning', title: 'Data Analytics with Python', place: 'NPTEL · IIT Roorkee', detail: 'Elite certificate with a consolidated score of 69%.' },
  { when: 'Jun 2026', kind: 'recognition', title: 'AINCAT 2026 and IBM AI Fundamentals', place: 'Naukri Campus · IBM SkillsBuild', detail: 'Participated in AINCAT 2026 (Jun 1) and earned the IBM SkillsBuild Artificial Intelligence Fundamentals credential (Jun 30).' },
  { when: 'Jul – Oct 2026', kind: 'learning', title: 'Microsensors and Nanosensors', place: 'NPTEL · IIT Guwahati', detail: 'Elite certificate with a consolidated score of 81%.' },
]

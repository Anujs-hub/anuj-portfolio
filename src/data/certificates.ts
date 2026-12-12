export type CertKind = 'Course' | 'Exam' | 'Recognition' | 'Participation'

export interface Certificate {
  id: string
  title: string
  issuer: string
  /** Exactly what the document says it is. Never upgraded. */
  type: string
  kind: CertKind
  date: string | null
  skill: string
  detail?: string
}

const c = (id: string) => ({ id })

export const certificates: Certificate[] = [
  { ...c('ibm-ai-fundamentals'), title: 'Artificial Intelligence Fundamentals', issuer: 'IBM SkillsBuild', type: 'Credential', kind: 'Course', date: 'Jun 30, 2026', skill: 'Artificial Intelligence' },
  { ...c('ericsson-21c'), title: '21st Century Technologies', issuer: 'Ericsson Educate', type: 'Program completion badge', kind: 'Course', date: null, skill: '5G, AI/ML, data science, IoT', detail: 'Introductory self-learning program on telecom and IT technologies.' },
  { ...c('nptel-data-analytics'), title: 'Data Analytics with Python', issuer: 'NPTEL · IIT Roorkee', type: 'Elite certificate', kind: 'Exam', date: 'Jan – Apr 2026', skill: 'Data Analytics, Python', detail: '12-week course. Consolidated score 69% (assignments 25/25, proctored exam 43.5/75).' },
  { ...c('nptel-microsensors'), title: 'Microsensors and Nanosensors', issuer: 'NPTEL · IIT Guwahati', type: 'Elite certificate', kind: 'Exam', date: 'Jul – Oct 2026', skill: 'Electronics, Sensors', detail: '12-week course. Consolidated score 81% (assignments 25/25, proctored exam 55.5/75).' },
  { ...c('letsupgrade-python'), title: 'Python Bootcamp', issuer: 'LetsUpgrade × NSDC × GDG MAD', type: 'Certificate of completion', kind: 'Course', date: 'May 21–23, 2025', skill: 'Python', detail: '3-day bootcamp. Issued Jul 2, 2025.' },
  { ...c('letsupgrade-cpp'), title: 'C++ Bootcamp', issuer: 'LetsUpgrade × NSDC × GDG MAD', type: 'Certificate of completion', kind: 'Course', date: 'Jan 10–11, 2025', skill: 'C++', detail: '2-day bootcamp. Issued Jul 2, 2025.' },
  { ...c('letsupgrade-sql'), title: 'SQL Bootcamp', issuer: 'LetsUpgrade × NSDC × GDG MAD', type: 'Certificate of completion', kind: 'Course', date: 'Jun 30 – Jul 2, 2025', skill: 'SQL', detail: '3-day bootcamp. Issued Jul 2, 2025.' },
  { ...c('coursera-aws-s3'), title: 'AWS S3 Basics', issuer: 'Coursera Project Network', type: 'Project certificate', kind: 'Course', date: 'Jul 7, 2025', skill: 'Cloud storage, AWS S3', detail: 'Online non-credit guided project.' },
  { ...c('udemy-data-analysis'), title: 'Master in Data Analysis and Analytics', issuer: 'Udemy', type: 'Certificate of completion', kind: 'Course', date: 'Jul 17, 2025', skill: 'Data Analysis', detail: '5.5 total hours.' },
  { ...c('productspace-analytics'), title: 'Product Analytics Workshop', issuer: 'Product Space', type: 'Certificate of active participation', kind: 'Participation', date: 'Dec 21, 2024', skill: 'Product analytics', detail: 'Live “Analytics for Product Managers” workshop.' },
  { ...c('techfest-iitb'), title: 'College Ambassador, Techfest', issuer: 'IIT Bombay', type: 'Certificate of appreciation', kind: 'Recognition', date: null, skill: 'Campus leadership', detail: 'Represented the institute at Asia’s largest science & technology festival with a rank under 2000.' },
  { ...c('isro-bah-2025'), title: 'Bharatiya Antariksh Hackathon 2025', issuer: 'ISRO × Hack2Skill', type: 'Certificate of acknowledgement', kind: 'Participation', date: '2025', skill: 'Space technology ideas', detail: 'Idea submission.' },
  { ...c('samsung-sft-2026'), title: 'Samsung Solve for Tomorrow 2026', issuer: 'Samsung', type: 'Certificate of participation', kind: 'Participation', date: '2026', skill: 'Design thinking' },
  { ...c('aincat-2026'), title: 'AINCAT 2026', issuer: 'Naukri Campus', type: 'Certificate of participation', kind: 'Participation', date: 'Jun 1, 2026', skill: 'Career aptitude', detail: 'India’s career aptitude test.' },
  { ...c('campuscrew-100k'), title: '100K Milestone Honor', issuer: 'CampusCrew', type: 'Community recognition', kind: 'Recognition', date: 'Jun 26, 2026', skill: 'Community', detail: 'Recognition as a member of the CampusCrew community.' },
]

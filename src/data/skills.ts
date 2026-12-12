export type GroupId = 'software' | 'backend' | 'data' | 'electronics' | 'tools'

export interface Group { id: GroupId; label: string; angle: number }
export interface Skill {
  name: string
  group: GroupId
  blurb: string
  projects?: string[]
  certs?: string[]
}

export const groups: Group[] = [
  { id: 'software', label: 'Software', angle: -90 },
  { id: 'backend', label: 'Backend', angle: -18 },
  { id: 'data', label: 'AI & Data', angle: 54 },
  { id: 'electronics', label: 'Electronics', angle: 126 },
  { id: 'tools', label: 'Tools', angle: 198 },
]

const P = 'policypulse', R = 'resume-analyzer', E = 'expense-tracker'

export const skills: Skill[] = [
  { name: 'Python', group: 'software', blurb: 'The language behind all three of my projects: backend services, text processing and data analysis.', projects: [P, R, E], certs: ['letsupgrade-python', 'nptel-data-analytics'] },
  { name: 'C++', group: 'software', blurb: 'Compiled language on my résumé alongside data structures and algorithms.', certs: ['letsupgrade-cpp'] },
  { name: 'JavaScript', group: 'software', blurb: 'Drives the PolicyPulse browser UI: fetch calls to the API and Chart.js dashboards.', projects: [P] },
  { name: 'TypeScript', group: 'software', blurb: 'Typed JavaScript. This portfolio is written in it.' },
  { name: 'React', group: 'software', blurb: 'Component-based UI library used to build this portfolio.' },
  { name: 'HTML', group: 'software', blurb: 'Semantic markup for the Resume Analyzer and Expense Tracker interfaces.', projects: [R, E] },
  { name: 'CSS', group: 'software', blurb: 'Responsive layouts for the Resume Analyzer upload and report views.', projects: [R, E] },
  { name: 'DSA', group: 'software', blurb: '300+ LeetCode problems solved; Codeforces rating 1273.' },
  { name: 'Complexity Analysis', group: 'software', blurb: 'Reasoning about time and space cost of algorithms.' },
  { name: 'FastAPI', group: 'backend', blurb: 'Python API framework powering PolicyPulse, including its Swagger UI.', projects: [P] },
  { name: 'Flask', group: 'backend', blurb: 'Lightweight Python web framework behind the Resume Analyzer and Expense Tracker.', projects: [R, E] },
  { name: 'REST APIs', group: 'backend', blurb: 'Validated JSON endpoints with safe error responses.', projects: [P, R] },
  { name: 'SQLAlchemy', group: 'backend', blurb: 'ORM mapping PolicyPulse policies and audit logs to SQLite.', projects: [P] },
  { name: 'SQL', group: 'backend', blurb: 'Relational queries for storing and analysing historical expense data.', projects: [E], certs: ['letsupgrade-sql'] },
  { name: 'SQLite', group: 'backend', blurb: 'Embedded database for PolicyPulse audit logs and the Expense Tracker.', projects: [P, E] },
  { name: 'MySQL', group: 'backend', blurb: 'Relational database on my résumé skills list.' },
  { name: 'PostgreSQL', group: 'backend', blurb: 'Relational database on my résumé skills list.' },
  { name: 'Pandas', group: 'data', blurb: 'Exploratory analysis of spending trends and category patterns.', projects: [E], certs: ['nptel-data-analytics'] },
  { name: 'NumPy', group: 'data', blurb: 'Numerical arrays underneath the data and ML stack.', projects: [E] },
  { name: 'Scikit-learn', group: 'data', blurb: 'Regression model that forecasts future spending.', projects: [E] },
  { name: 'Matplotlib', group: 'data', blurb: 'Time-series visualisations that surface seasonal patterns and anomalies.', projects: [E] },
  { name: 'NLP', group: 'data', blurb: 'Text extraction and semantic matching of resumes against role requirements.', projects: [R] },
  { name: 'Data Analytics', group: 'data', blurb: 'Coursework in analysing data with Python and structured analytics methods.', certs: ['nptel-data-analytics', 'udemy-data-analysis', 'productspace-analytics'] },
  { name: 'AI Fundamentals', group: 'data', blurb: 'Foundations of artificial intelligence from IBM SkillsBuild.', certs: ['ibm-ai-fundamentals'] },
  { name: 'ECE foundation', group: 'electronics', blurb: 'Electronics & Communication Engineering undergraduate at PDPM IIITDM Jabalpur.' },
  { name: 'Git', group: 'tools', blurb: 'Version control for every project.', projects: [P, R, E] },
  { name: 'GitHub', group: 'tools', blurb: 'Hosts all three repositories.', projects: [P, R, E] },
  { name: 'GitHub Actions', group: 'tools', blurb: 'CI workflow that runs the PolicyPulse test suite.', projects: [P] },
  { name: 'AWS S3', group: 'tools', blurb: 'Object storage fundamentals from a guided Coursera project.', certs: ['coursera-aws-s3'] },
]

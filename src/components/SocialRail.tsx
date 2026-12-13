import { GithubIcon, LinkedinIcon } from './Icons'
import { profile } from '../data/profile'

const links = [
  { label: 'GitHub', href: profile.links.github, icon: <GithubIcon />, className: 'social-rail__link--github' },
  { label: 'LinkedIn', href: profile.links.linkedin, icon: <LinkedinIcon />, className: 'social-rail__link--linkedin' },
  { label: 'LeetCode', href: profile.links.leetcode, icon: <LeetCodeIcon />, className: 'social-rail__link--leetcode' },
  { label: 'Codeforces', href: profile.links.codeforces, icon: <CodeforcesIcon />, className: 'social-rail__link--codeforces' },
]

export function SocialRail() {
  return (
    <nav aria-label="Social and coding profiles" className="social-rail">
      {links.map(({ label, href, icon, className }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label} profile (opens in a new tab)`}
          title={label}
          className={`social-rail__link ${className}`}
        >
          <span className="social-rail__icon">{icon}</span>
          <span className="social-rail__tooltip" aria-hidden="true">{label}</span>
        </a>
      ))}
    </nav>
  )
}

function LeetCodeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M14.4 3.2 7.7 10a6.5 6.5 0 0 0 0 9.2 6.5 6.5 0 0 0 9.2 0l1.5-1.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      <path d="m11.1 6.6 6.1 6.1M9.5 14.2h10" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m14.4 3.2 1.8-1.1" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  )
}

function CodeforcesIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="7" width="5" height="14" rx="2.5" fill="#F3C344" />
      <rect x="9.5" y="3" width="5" height="18" rx="2.5" fill="#1E9FD3" />
      <rect x="16" y="9" width="5" height="12" rx="2.5" fill="#D8242F" />
    </svg>
  )
}

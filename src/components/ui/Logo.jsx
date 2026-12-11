import './Logo.css'

/* Wordmark: a round stamp with a fish over a wave, beside the name. */
export default function Logo({ onClick, tone = 'ink' }) {
  return (
    <a href="#top" className={`logo logo--${tone}`} onClick={onClick} aria-label="KADAL Coastal Kitchen, back to top">
      <svg className="logo__mark" viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="20" fill="currentColor" />
        <path d="M9 16.5c3-4.6 8.4-6.8 13.2-5.8 2.6.5 4.8 2 6.6 4.2l3.4-2.6v8.4l-3.4-2.6c-1.8 2.2-4 3.7-6.6 4.2-4.8 1-10.2-1.2-13.2-5.8Z" className="logo__fish" />
        <circle cx="24.4" cy="15.6" r="1.2" fill="currentColor" />
        <path d="M7 28c2.6 0 2.6-2.4 5.2-2.4s2.6 2.4 5.2 2.4 2.6-2.4 5.2-2.4 2.6 2.4 5.2 2.4 2.6-2.4 5.2-2.4" fill="none" className="logo__wave" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span className="logo__text">
        KADAL
        <span className="logo__sub">Coastal Kitchen</span>
      </span>
    </a>
  )
}

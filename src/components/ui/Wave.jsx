/*
  A soft wave edge. `fill` is the colour of the section the wave belongs to;
  place it at the top of that section (or flip it for the bottom edge).
*/
export default function Wave({ fill = 'var(--sea)', flip = false, className = '' }) {
  return (
    <svg
      className={`wave ${flip ? 'wave--flip' : ''} ${className}`}
      viewBox="0 0 1440 56"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 32c80-14 160-22 240-12s160 30 240 30 160-24 240-30 160 6 240 18 160 18 240 10 160-24 240-28v36H0Z"
        fill={fill}
      />
    </svg>
  )
}

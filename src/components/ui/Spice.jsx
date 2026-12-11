/* Chilli meter: filled chillies out of three. */
export default function Spice({ level, size = 14 }) {
  const label = level === 0 ? 'Not spicy' : `Spice ${level} of 3`
  return (
    <span className="spice" role="img" aria-label={label} title={label}>
      {[1, 2, 3].map((n) => (
        <svg key={n} viewBox="0 0 16 16" width={size} height={size} className={n <= level ? 'is-on' : ''} aria-hidden="true">
          <path d="M10.6 1.2c.4-.4 1.1-.2 1.1.4 0 .8.5 1.4 1.3 1.6.6.1.7.9.2 1.2-.4.3-.6.7-.6 1.2 0 5.2-4.2 9.2-9.6 9.2-.8 0-1-.9-.3-1.3 4.3-2.3 6-5.3 6.2-8.5 0-.7.4-1.3 1-1.6.4-.2.6-.6.5-1.1-.1-.5 0-.8.2-1.1Z" />
        </svg>
      ))}
    </span>
  )
}

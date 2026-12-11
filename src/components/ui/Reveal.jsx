import { motion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

/* Fade-and-rise for blocks entering the viewport. */
export default function Reveal({ as = 'div', delay = 0, y = 28, className, children, ...rest }) {
  const Tag = motion[as] ?? motion.div
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.8, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/* Headline lines that slide up from behind a mask, one after another. */
export function LineReveal({ lines, className, delay = 0, as: Tag = 'h2', id }) {
  return (
    <Tag className={className} id={id}>
      {lines.map((line, i) => (
        <span key={i} className="line-mask">
          <motion.span
            className="line-mask__inner"
            initial={{ y: '105%' }}
            whileInView={{ y: '0%' }}
            viewport={{ once: true, margin: '0px 0px -8% 0px' }}
            transition={{ duration: 0.9, ease: EASE, delay: delay + i * 0.08 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

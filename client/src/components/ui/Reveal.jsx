import { useEffect, useRef, useState } from 'react'
import { useShowcase } from '../../context/ShowcaseContext'

/**
 * Subtle scroll-reveal wrapper. Disabled when animations are off.
 */
const Reveal = ({
  children,
  className = '',
  delay = 0,
  as: Component = 'div',
  ...props
}) => {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const { animations } = useShowcase()

  useEffect(() => {
    if (!animations) {
      setVisible(true)
      return undefined
    }

    const el = ref.current
    if (!el) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [animations])

  return (
    <Component
      ref={ref}
      className={[
        'reveal',
        visible ? 'reveal-visible' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...props}
    >
      {children}
    </Component>
  )
}

export default Reveal

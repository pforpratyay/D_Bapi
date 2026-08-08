import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Scrolls to top on route changes (footer / nav links).
 * If the URL has a hash (e.g. /#story), scrolls to that element instead.
 */
const ScrollToTop = () => {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '')
      // Wait a frame so the target page can paint
      requestAnimationFrame(() => {
        const el = document.getElementById(id)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        } else {
          window.scrollTo(0, 0)
        }
      })
      return
    }

    window.scrollTo(0, 0)
  }, [pathname, hash, key])

  return null
}

export default ScrollToTop

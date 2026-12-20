import { useEffect, useMemo, useRef, useState } from 'react'

/* ------------------------------------------------------------------
   1) useScrollAnimation
   Tells you when an element has scrolled into view.
   Usage:
     const { ref, isVisible } = useScrollAnimation<HTMLDivElement>()
     <div ref={ref} className={isVisible ? 'opacity-100' : 'opacity-0'} />
------------------------------------------------------------------- */

interface ScrollAnimationOptions {
  threshold?: number   // how much of the element must be visible (0 to 1)
  rootMargin?: string  // trigger a little before/after the edge of the screen
  once?: boolean       // true = animate only the first time
}

export function useScrollAnimation<T extends HTMLElement = HTMLDivElement>({
  threshold = 0.15,
  rootMargin = '0px 0px -60px 0px',
  once = true,
}: ScrollAnimationOptions = {}) {
  const ref = useRef<T>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    // Very old browsers: just show the content
    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setIsVisible(false)
        }
      },
      { threshold, rootMargin },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [threshold, rootMargin, once])

  return { ref, isVisible }
}

/* ------------------------------------------------------------------
   2) useDeviceCapability
   Decides whether the device can handle 3D and heavy animation.
   Usage:
     const { use3D, reduceAnimations } = useDeviceCapability()
     {use3D ? <HouseModel /> : <img src="/images/hero-house.webp" />}
------------------------------------------------------------------- */

type NavigatorExtra = Navigator & {
  deviceMemory?: number
  connection?: { saveData?: boolean }
}

function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches,
  )

  useEffect(() => {
    const mql = window.matchMedia(query)
    const onChange = () => setMatches(mql.matches)
    onChange()
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [query])

  return matches
}

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

function detectLowPowerDevice(): boolean {
  const nav = navigator as NavigatorExtra
  const fewCores = (nav.hardwareConcurrency ?? 8) <= 4
  const lowMemory = (nav.deviceMemory ?? 8) <= 4
  const dataSaver = nav.connection?.saveData === true
  return fewCores || lowMemory || dataSaver
}

export function useDeviceCapability() {
  const isMobile = useMediaQuery('(max-width: 767px)')
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  const hasWebGL = useMemo(detectWebGL, [])
  const isLowPower = useMemo(detectLowPowerDevice, [])

  return {
    isMobile,
    prefersReducedMotion,
    // Show the real 3D scene only on capable desktop/tablet devices
    use3D: hasWebGL && !isMobile && !isLowPower && !prefersReducedMotion,
    // Use lighter animations on phones or when the user asks for less motion
    reduceAnimations: isMobile || prefersReducedMotion,
  }
}
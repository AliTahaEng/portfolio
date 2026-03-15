import { useEffect, useRef } from 'react'
import type React from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function useScrollReveal(selector: string, stagger = 0) {
  const containerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!containerRef.current || prefersReducedMotion()) return
    const elements = containerRef.current.querySelectorAll(selector)
    if (!elements.length) return

    const ctx = gsap.context(() => {
      gsap.from(elements, {
        opacity: 0, y: 40, duration: 0.7, ease: 'power2.out', stagger,
        scrollTrigger: { trigger: containerRef.current, start: 'top 80%', once: true },
      })
    }, containerRef)

    return () => ctx.revert()
  }, [selector, stagger])

  return containerRef
}

export function useCountUp(
  ref: React.RefObject<HTMLSpanElement | null>,
  target: number,
  enabled: boolean,
  decimal = false,
) {
  useEffect(() => {
    if (!ref.current || !enabled) return
    if (prefersReducedMotion()) {
      ref.current.textContent = decimal ? target.toFixed(1) : String(target)
      return
    }
    const obj = { val: 0 }
    gsap.to(obj, {
      val: target, duration: 1.5, ease: 'power2.out',
      onUpdate: () => {
        if (ref.current)
          ref.current.textContent = decimal ? obj.val.toFixed(1) : Math.round(obj.val).toString()
      },
    })
  }, [ref, target, enabled, decimal])
}

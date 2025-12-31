'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/**
 * S-TIER: Global Scroll Observer
 * 
 * Manages entrance animations by setting [data-in-view="true"]
 * on elements with .animate-in class when they enter viewport.
 * 
 * Advantages over Framer Motion whileInView:
 * 1. Zero JS weight after setup
 * 2. Native CSS performance (GPU compositing)
 * 3. No layout thrashing (triggers once)
 */
export function ScrollObserver() {
  const pathname = usePathname()

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-in-view', 'true')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '50px' }
    )

    const scan = () => {
      const elements = document.querySelectorAll('.animate-in, .animate-in-right, .animate-in-fade')
      elements.forEach(el => {
        if (el.getAttribute('data-in-view') !== 'true') {
          observer.observe(el)
        }
      })
    }

    scan()

    // MutationObserver for SPA navigation / dynamic content
    const mutationObserver = new MutationObserver(() => scan())
    mutationObserver.observe(document.body, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      mutationObserver.disconnect()
    }
  }, [pathname])

  return null
}

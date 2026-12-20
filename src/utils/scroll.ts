// ============================================================
//  RELIABLE SCROLLING & ENQUIRY PRE-SELECTION HELPERS
//  Works reliably on both mobile (after menu close) and desktop.
// ============================================================

export function scrollToSection(id: string): void {
  const targetId = id.replace(/^#/, '')
  const element = document.getElementById(targetId)
  if (!element) {
    // Fallback to hash update
    window.location.hash = `#${targetId}`
    return
  }

  const headerOffset = 84
  const rect = element.getBoundingClientRect()
  const top = rect.top + window.pageYOffset - headerOffset

  window.scrollTo({
    top: Math.max(0, top),
    behavior: 'smooth',
  })
}

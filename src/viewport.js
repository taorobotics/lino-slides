// Keep native details controls and fit their panels inside the visible scroll area.
function placeMenu(details, reveal = false) {
  const menu = details.querySelector('.glass')
  const anchor = details.querySelector('summary').getBoundingClientRect()
  const header = document.querySelector('.studiohead, .header')
  let top = details.closest('header') ? 0 : header.getBoundingClientRect().bottom
  let bottom = window.innerHeight
  const pane = details.closest('.inspector, .work')
  if (pane && getComputedStyle(pane).overflowY !== 'visible') {
    const bounds = pane.getBoundingClientRect()
    top = Math.max(top, bounds.top)
    bottom = Math.min(bottom, bounds.bottom)
  }
  const below = bottom - anchor.bottom - 16
  const above = anchor.top - top - 16
  const up = below < menu.scrollHeight + 2 && above > below
  details.classList.toggle('opens-up', up)
  menu.style.setProperty('--available', Math.max(0, Math.floor(up ? above : below)) + 'px')
  if (reveal) {
    const current = menu.querySelector('[aria-pressed=true], [aria-current=true]')
    menu.scrollTop = current ? current.offsetTop - (menu.clientHeight - current.offsetHeight) / 2 : 0
  }
}

// Position each native menu before painting it, even on a quick close and reopen.
const menuObserver = new MutationObserver((changes) => {
  for (const { target } of changes) {
    if (target.isConnected && target.matches('details.dropdown[open]')) placeMenu(target, true)
  }
})
menuObserver.observe(document.getElementById('app'), { subtree: true, attributeFilter: ['open'] })

function placeOpenMenu(e) {
  const open = document.querySelector('details.dropdown[open]')
  if (open && e.target !== open.querySelector('.glass')) placeMenu(open)
}
window.addEventListener('resize', placeOpenMenu)
document.addEventListener('scroll', placeOpenMenu, { capture: true, passive: true })

// Only scroll the thumbnail strip, never the surrounding editor or document.
function revealSlide() {
  const strip = document.querySelector('.thumbs')
  const active = strip?.querySelector('.thumb.active')
  if (!active) return
  const box = strip.getBoundingClientRect()
  const slide = active.getBoundingClientRect()
  if (getComputedStyle(strip).display === 'flex') {
    const left = document.querySelector('.railtools').getBoundingClientRect().right
    if (slide.left < left) strip.scrollLeft += slide.left - left
    else if (slide.right > box.right - 12) strip.scrollLeft += slide.right - box.right + 12
  } else {
    if (slide.top < box.top) strip.scrollTop += slide.top - box.top
    else if (slide.bottom > box.bottom - 8) strip.scrollTop += slide.bottom - box.bottom + 8
  }
}

const stripObserver = new ResizeObserver(revealSlide)

export function watchStrip(strip, lastStrip) {
  stripObserver.disconnect()
  if (!strip) return
  if (lastStrip) strip.scrollTo(lastStrip.left, lastStrip.top)
  stripObserver.observe(strip)
  stripObserver.observe(strip.querySelector('.thumb.active'))
  revealSlide()
}

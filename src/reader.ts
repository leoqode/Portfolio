export function setupReader() {
  const opener = document.querySelector<HTMLButtonElement>('#density-open')
  const dialog = document.querySelector<HTMLDialogElement>('#density-reader')
  if (!opener || !dialog) return

  const scroll = dialog.querySelector<HTMLElement>('.reader-scroll')
  const page = dialog.querySelector<HTMLImageElement>('#reader-page')
  const grids = dialog.querySelector<HTMLImageElement>('#reader-grids')
  const rule = dialog.querySelector<HTMLButtonElement>('#reader-rule')
  const maps = dialog.querySelector<HTMLButtonElement>('#reader-maps')
  const zoom = dialog.querySelector<HTMLButtonElement>('#reader-zoom')
  const close = dialog.querySelector<HTMLButtonElement>('#reader-close')
  if (!scroll || !page || !grids || !rule || !maps || !zoom || !close) return

  let pending: number | undefined
  let hoverReady = true
  const cancelHover = () => {
    window.clearTimeout(pending)
    pending = undefined
  }

  const setZoom = (enlarged: boolean) => {
    scroll.classList.toggle('is-zoomed', enlarged)
    zoom.textContent = enlarged ? 'Fit page' : 'Zoom in'
    // Zoom toward the hand-drawn 9 × 9 example on the selected sheet.
    const sheet = page.hidden ? grids : page
    const x = page.hidden ? 0.48 : 0.22
    const y = page.hidden ? 0.45 : 0.76
    scroll.scrollTo(
      enlarged ? sheet.clientWidth * x - scroll.clientWidth / 2 : 0,
      enlarged ? sheet.clientHeight * y - scroll.clientHeight / 2 : 0,
    )
  }
  const showMaps = (show: boolean) => {
    page.hidden = show
    grids.hidden = !show
    rule.setAttribute('aria-pressed', String(!show))
    maps.setAttribute('aria-pressed', String(show))
    setZoom(false)
  }

  const open = () => {
    cancelHover()
    if (dialog.open || document.hidden) return
    hoverReady = false
    const from = opener.getBoundingClientRect()
    dialog.showModal()
    showMaps(false)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const to = page.getBoundingClientRect()
    if (!to.width || !to.height) return
    const x = from.left - to.left + (from.width - to.width) / 2
    const y = from.top - to.top + (from.height - to.height) / 2
    const scale = Math.min(from.width / to.width, from.height / to.height)
    page.animate(
      [
        { transform: `translate(${x}px, ${y}px) rotate(-16deg) scale(${scale})`, opacity: 0.24 },
        { transform: 'none', opacity: 1 },
      ],
      { duration: 410, easing: 'cubic-bezier(.19,.75,.26,1)' },
    )
  }

  // A scroll or a reveal under a stationary cursor isn't a hover request.
  opener.addEventListener('pointermove', (event) => {
    if (pending !== undefined) return
    if (!hoverReady || event.pointerType !== 'mouse' || event.buttons) return
    if (!window.matchMedia('(any-hover: hover)').matches) return
    pending = window.setTimeout(open, 330)
  })
  opener.addEventListener('pointerleave', cancelHover)
  opener.addEventListener('pointerdown', cancelHover)
  document.addEventListener('keydown', cancelHover)
  window.addEventListener('scroll', cancelHover, { passive: true, capture: true })
  window.addEventListener('blur', cancelHover)
  document.addEventListener('visibilitychange', cancelHover)
  // Dismissing the dialog can uncover the button under a stationary pointer.
  document.addEventListener('pointermove', (event) => {
    if (!hoverReady && !dialog.open && event.target !== opener) hoverReady = true
  })
  opener.addEventListener('click', open)
  rule.addEventListener('click', () => showMaps(false))
  maps.addEventListener('click', () => showMaps(true))
  zoom.addEventListener('click', () => setZoom(!scroll.classList.contains('is-zoomed')))
  close.addEventListener('click', () => dialog.close())
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || event.target === scroll) dialog.close()
  })
  dialog.addEventListener('close', () => {
    hoverReady = !opener.matches(':hover')
    opener.focus({ preventScroll: true })
  })
}

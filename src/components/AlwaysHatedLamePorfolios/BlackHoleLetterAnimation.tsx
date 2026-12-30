import { useEffect, useRef, useState } from 'react'
import { placeStill } from '../../space/still'
import './BlackHoleLetterAnimation.css'

const BlackHoleComp = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const githubRef = useRef<HTMLAnchorElement>(null)
  const linkedinRef = useRef<HTMLAnchorElement>(null)
  const sceneRef = useRef<ReturnType<typeof import('../../space/scene').startScene> | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const github = githubRef.current
    const linkedin = linkedinRef.current
    if (!canvas || !github || !linkedin) return
    let cancelled = false
    const section = document.getElementById('sky')
    if (!section) return
    const showStill = () => {
      if (sceneRef.current) return
      const { clientWidth: w, clientHeight: h } = canvas
      placeStill(github, linkedin, w, h, Math.min(1.3 * w, 1.32 * h))
    }
    const resize = new ResizeObserver(showStill)
    resize.observe(canvas)
    showStill()
    const still = () => {
      if (!cancelled) {
        section.classList.add('static')
        // The still image omits the 160svh camera run above the article.
        if (window.location.hash === '#profile') {
          document.getElementById('profile')?.scrollIntoView({ behavior: 'instant' })
        }
        showStill()
      }
    }
    import('../../space/scene')
      .then(({ startScene }) => {
        if (cancelled) return
        const context = canvas.getContext('webgl2', { antialias: false, alpha: false })
        if (!context) return still()
        sceneRef.current = startScene({
          canvas,
          context,
          section,
          github,
          linkedin,
          onReady: setReady,
        })
      })
      .catch((error) => {
        console.warn('Using the static black hole.', error)
        still()
      })
    return () => {
      cancelled = true
      resize.disconnect()
      sceneRef.current?.dispose()
      sceneRef.current = null
    }
  }, [])

  return (
    <>
      <canvas
        ref={canvasRef}
        className="webgl"
        tabIndex={ready ? 0 : -1}
        aria-label="3D black hole. Arrow keys rotate, R resets the view, P toggles motion."
        aria-keyshortcuts="P R"
      />
      <a ref={githubRef} className="satellite github" href="https://github.com/leoqode">
        <span>GitHub</span>
      </a>
      <a
        ref={linkedinRef}
        className="satellite linkedin"
        href="https://www.linkedin.com/in/leonardojim/"
      >
        <span>LinkedIn</span>
      </a>
      <a className="about-link" href="#profile">
        About me ↓
      </a>
    </>
  )
}

export default BlackHoleComp

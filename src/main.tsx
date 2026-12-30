import { createRoot } from 'react-dom/client'
import BlackHoleComp from './components/AlwaysHatedLamePorfolios/BlackHoleLetterAnimation'
import { setupReader } from './reader'

setupReader()

// Start a profile visit or reload at the actual stop, even if initialization
// interrupts the browser's initial smooth scroll. Leave Back/Forward alone.
const [navigation] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
if (navigation?.type !== 'back_forward' && window.location.hash === '#profile') {
  document.getElementById('profile')?.scrollIntoView({ behavior: 'instant' })
}

const root = document.getElementById('simulation')
if (root) createRoot(root).render(<BlackHoleComp />)

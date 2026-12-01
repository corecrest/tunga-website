import { createRoot, hydrateRoot } from 'react-dom/client'
import BetaPage from './BetaPage'

const root = document.getElementById('root')!
if (root.hasChildNodes()) {
  hydrateRoot(root, <BetaPage />)
} else {
  createRoot(root).render(<BetaPage />)
}

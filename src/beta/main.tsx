import { createRoot, hydrateRoot } from 'react-dom/client'
import BetaPage from './BetaPage'
import { captureRef } from '../referral'

captureRef()

const root = document.getElementById('root')!
if (root.hasChildNodes()) {
  hydrateRoot(root, <BetaPage />)
} else {
  createRoot(root).render(<BetaPage />)
}

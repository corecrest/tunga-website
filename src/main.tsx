import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import { pageFor } from './pages'

const app = <App page={pageFor(window.location.pathname)} />
const root = document.getElementById('root')!
if (root.hasChildNodes()) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}

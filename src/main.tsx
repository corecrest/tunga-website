import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import { isPrivacyPolicyPath } from './PrivacyPolicy'

const app = <App onPolicy={isPrivacyPolicyPath(window.location.pathname)} />
const root = document.getElementById('root')!
if (root.hasChildNodes()) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}

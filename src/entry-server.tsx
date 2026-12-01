import { renderToString } from 'react-dom/server'
import App from './App'
import BetaPage from './beta/BetaPage'
import { isPrivacyPolicyPath } from './PrivacyPolicy'

export function render(path = '/') {
  return renderToString(<App onPolicy={isPrivacyPolicyPath(path)} />)
}

export function renderBeta() {
  return renderToString(<BetaPage />)
}

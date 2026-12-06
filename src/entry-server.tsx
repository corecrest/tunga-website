import { renderToString } from 'react-dom/server'
import App from './App'
import BetaPage from './beta/BetaPage'
import { pageFor } from './pages'

export function render(path = '/') {
  return renderToString(<App page={pageFor(path)} />)
}

export function renderBeta() {
  return renderToString(<BetaPage />)
}

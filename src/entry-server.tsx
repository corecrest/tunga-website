import { renderToString } from 'react-dom/server'
import App from './App'
import { isPrivacyPolicyPath } from './PrivacyPolicy'

export function render(path = '/') {
  return renderToString(<App onPolicy={isPrivacyPolicyPath(path)} />)
}

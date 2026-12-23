import { hydrateRoot } from 'react-dom/client'
import TonightPage from './tonight-page'

// A framework such as Next.js does this for you.
const html = document.getElementById('root')!
hydrateRoot(html, <TonightPage />, {
  onRecoverableError: (error) => console.error('The page differs:', error),
})

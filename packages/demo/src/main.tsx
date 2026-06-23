import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../../bodymap/src/components/BodyMap.css'
import { App } from './App'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

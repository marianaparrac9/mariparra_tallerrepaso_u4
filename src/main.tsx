import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './app.css'
import tallermari from './pages/tallermari'

const Taller = tallermari

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Taller />
  </StrictMode>
)

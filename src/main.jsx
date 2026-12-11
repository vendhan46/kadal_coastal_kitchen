import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
/* Global tokens and base styles must load before component styles so components can override them. */
import './styles/global.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

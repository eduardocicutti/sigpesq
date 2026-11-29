import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/ibm-plex-sans/400.css'
import '@fontsource/ibm-plex-sans/500.css'
import '@fontsource/ibm-plex-sans/600.css'
import '@fontsource/ibm-plex-mono/400.css'
const demonstracao = import.meta.env.MODE === 'demo' || import.meta.env.VITE_MODO === 'demo'
const { default: App } = demonstracao
  ? await import('./Sigpesq.jsx')
  : await import('./ProjetosApi.jsx')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

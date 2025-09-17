import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import PlayerContextsProvider from './Context/PlayerContexts.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <PlayerContextsProvider>
       <App />

    </PlayerContextsProvider>
   
    </BrowserRouter>
  </StrictMode>,
)

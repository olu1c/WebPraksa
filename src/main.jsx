import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import HomePage from './components/HomePage.jsx'
import { ShopProvider } from './components/ShopContext.jsx'




createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ShopProvider>

    <App />
    </ShopProvider>
  </StrictMode>,
)

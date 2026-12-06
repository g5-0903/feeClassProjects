import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(   //create virtual DOM and render the App component with method chaining.
  <StrictMode>
    <App />
  </StrictMode>,
)

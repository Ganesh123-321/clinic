import React from 'react'
import ReactDOM from 'react-dom/client'
import './fonts.css'  // Import fonts first
import './index.css'   // Then import Tailwind
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
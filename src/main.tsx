import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// Wait for DOM to be ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp)
} else {
  initApp()
}

function initApp() {
  const rootElement = document.getElementById('page-perfect-root')
  
  if (rootElement) {
    console.log('✅ Found root element, mounting React app...')
    
    ReactDOM.createRoot(rootElement).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    )
    
    console.log('✅ React app mounted successfully')
  } else {
    console.error('❌ Root element #page-perfect-root not found')
    console.log('Available elements:', document.body.innerHTML.substring(0, 500))
  }
}
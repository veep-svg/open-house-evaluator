import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Register service worker for PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => console.log('SW registered'))
      .catch(error => console.log('SW registration failed'))
  })
}

// iOS standalone mode detection
const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent)
const isStandalone = window.navigator.standalone === true

if (isIOS && isStandalone) {
  document.body.classList.add('ios-standalone')
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

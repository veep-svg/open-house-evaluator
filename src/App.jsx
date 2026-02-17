import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './hooks/useAuth'
import { PropertiesProvider } from './hooks/useProperties'
import { ConfigProvider } from './hooks/useConfig'

// Pages
import AuthPage from './pages/AuthPage'
import HomePage from './pages/HomePage'
import PropertyFormPage from './pages/PropertyFormPage'
import PropertyDetailPage from './pages/PropertyDetailPage'
import ConfigPage from './pages/ConfigPage'
import ComparePage from './pages/ComparePage'

// Components
import BottomNav from './components/BottomNav'
import { Toaster } from './components/Toaster'

function App() {
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    // Prevent zoom on double tap (iOS)
    let lastTouchEnd = 0
    document.addEventListener('touchend', (e) => {
      const now = Date.now()
      if (now - lastTouchEnd <= 300) {
        e.preventDefault()
      }
      lastTouchEnd = now
    }, { passive: false })

    // Hide splash after load
    setTimeout(() => setIsReady(true), 100)
  }, [])

  if (!isReady) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        background: '#2c5282'
      }}>
        <div style={{
          fontSize: '80px',
          animation: 'pulse 1s infinite'
        }}>🏠</div>
      </div>
    )
  }

  return (
    <AuthProvider>
      <ConfigProvider>
        <PropertiesProvider>
          <Router>
            <div style={{ 
              flex: 1, 
              display: 'flex', 
              flexDirection: 'column',
              paddingBottom: '80px' // Space for bottom nav
            }}>
              <Routes>
                <Route path="/auth" element={<AuthPage />} />
                <Route path="/" element={<HomePage />} />
                <Route path="/new" element={<PropertyFormPage />} />
                <Route path="/property/:id" element={<PropertyDetailPage />} />
                <Route path="/compare" element={<ComparePage />} />
                <Route path="/config" element={<ConfigPage />} />
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
              <BottomNav />
            </div>
            <Toaster />
          </Router>
        </PropertiesProvider>
      </ConfigProvider>
    </AuthProvider>
  )
}

export default App

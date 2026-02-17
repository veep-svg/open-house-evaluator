import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Home, Settings, BarChart2, Plus } from 'lucide-react'

export default function BottomNav() {
  const navigate = useNavigate()
  const location = useLocation()
  const path = location.pathname

  // Don't show on auth page
  if (path === '/auth') return null

  const isActive = (p) => path === p

  return (
    <nav style={styles.nav}>
      <button
        style={styles.button}
        onClick={() => navigate('/')}
      >
        <Home 
          size={24} 
          color={isActive('/') ? '#2c5282' : '#718096'}
          strokeWidth={isActive('/') ? 2.5 : 2}
        />
      </button>
      
      <button
        style={styles.addButton}
        onClick={() => navigate('/new')}
      >
        <Plus size={28} color="white" />
      </button>
      
      <button
        style={styles.button}
        onClick={() => navigate('/compare')}
      >
        <BarChart2 
          size={24} 
          color={isActive('/compare') ? '#2c5282' : '#718096'}
          strokeWidth={isActive('/compare') ? 2.5 : 2}
        />
      </button>
      
      <button
        style={styles.button}
        onClick={() => navigate('/config')}
      >
        <Settings 
          size={24} 
          color={isActive('/config') ? '#2c5282' : '#718096'}
          strokeWidth={isActive('/config') ? 2.5 : 2}
        />
      </button>
    </nav>
  )
}

const styles = {
  nav: {
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    height: '80px',
    background: 'white',
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 'env(safe-area-inset-bottom, 0px)',
    boxShadow: '0 -2px 10px rgba(0,0,0,0.1)',
    zIndex: 1000
  },
  button: {
    flex: 1,
    height: '60px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'none',
    border: 'none',
    cursor: 'pointer'
  },
  addButton: {
    width: '56px',
    height: '56px',
    borderRadius: '50%',
    background: '#2c5282',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: 'none',
    boxShadow: '0 4px 12px rgba(44, 82, 130, 0.4)',
    cursor: 'pointer',
    marginTop: '-20px'
  }
}

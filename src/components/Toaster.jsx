import React, { useState, useEffect } from 'react'

let toastCallback = null

export function showToast(message, type = 'info') {
  if (toastCallback) {
    toastCallback(message, type)
  }
}

export function Toaster() {
  const [toast, setToast] = useState(null)

  useEffect(() => {
    toastCallback = (message, type) => {
      setToast({ message, type })
      setTimeout(() => setToast(null), 3000)
    }
    return () => { toastCallback = null }
  }, [])

  if (!toast) return null

  const colors = {
    success: '#48bb78',
    error: '#e53e3e',
    info: '#4299e1'
  }

  return (
    <div style={{
      ...styles.toast,
      background: colors[toast.type] || colors.info
    }}>
      {toast.message}
    </div>
  )
}

const styles = {
  toast: {
    position: 'fixed',
    top: 'calc(env(safe-area-inset-top, 20px) + 20px)',
    left: '50%',
    transform: 'translateX(-50%)',
    padding: '12px 24px',
    borderRadius: '8px',
    color: 'white',
    fontWeight: '600',
    zIndex: 9999,
    animation: 'fadeIn 0.3s ease'
  }
}

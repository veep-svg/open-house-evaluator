import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function AuthPage() {
  const [isSignUp, setIsSignUp] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { signIn, signUp, user } = useAuth()
  const navigate = useNavigate()

  if (user) {
    navigate('/')
    return null
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const { error } = isSignUp 
      ? await signUp(email, password)
      : await signIn(email, password)

    if (error) {
      setError(error.message)
    } else {
      navigate('/')
    }
    setLoading(false)
  }

  return (
    <div style={styles.container}>
      <div style={styles.logo}>🏠</div>
      <h1 style={styles.title}>Open House Evaluator</h1>
      <p style={styles.subtitle}>Rate and compare properties</p>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
          required
        />
        
        {error && <p style={styles.error}>{error}</p>}

        <button type="submit" style={styles.button} disabled={loading}>
          {loading ? 'Loading...' : (isSignUp ? 'Sign Up' : 'Sign In')}
        </button>
      </form>

      <button 
        onClick={() => setIsSignUp(!isSignUp)}
        style={styles.toggle}
      >
        {isSignUp ? 'Already have an account? Sign In' : 'Need an account? Sign Up'}
      </button>
    </div>
  )
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    padding: '40px 20px',
    background: '#f7fafc'
  },
  logo: {
    fontSize: '80px',
    marginBottom: '20px'
  },
  title: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#2c5282',
    marginBottom: '10px'
  },
  subtitle: {
    color: '#718096',
    marginBottom: '40px'
  },
  form: {
    width: '100%',
    maxWidth: '320px'
  },
  input: {
    width: '100%',
    padding: '16px',
    marginBottom: '12px',
    border: '2px solid #e2e8f0',
    borderRadius: '12px',
    fontSize: '16px',
    background: 'white'
  },
  button: {
    width: '100%',
    padding: '16px',
    background: '#2c5282',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontSize: '18px',
    fontWeight: '600',
    cursor: 'pointer',
    marginTop: '10px'
  },
  toggle: {
    marginTop: '20px',
    background: 'none',
    border: 'none',
    color: '#4299e1',
    fontSize: '14px',
    cursor: 'pointer'
  },
  error: {
    color: '#e53e3e',
    fontSize: '14px',
    marginBottom: '10px',
    textAlign: 'center'
  }
}

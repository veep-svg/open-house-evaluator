import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useProperties } from '../hooks/useProperties'
import { calculateScore, getScoreColor } from '../utils/scoring'
import { useConfig } from '../hooks/useConfig'
import { ArrowLeft, Trash2 } from 'lucide-react'

export default function PropertyDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getProperty, deleteProperty } = useProperties()
  const { config } = useConfig()
  
  const property = getProperty(id)
  
  if (!property) {
    return <div style={styles.center}>Property not found</div>
  }

  const { score, dealbreakers } = calculateScore(property, config)
  const color = getScoreColor(score)

  const handleDelete = async () => {
    if (confirm('Delete this property?')) {
      await deleteProperty(id)
      navigate('/')
    }
  }

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <button onClick={() => navigate('/')} style={styles.back}>
          <ArrowLeft />
        </button>
        <h1 style={styles.title}>Property Details</h1>
        <button onClick={handleDelete} style={styles.delete}>
          <Trash2 color="#e53e3e" />
        </button>
      </header>

      <div style={styles.scoreCard}>
        <div style={{...styles.scoreCircle, background: color}}>
          <span style={styles.scoreNumber}>{score}</span>
          <span style={styles.scoreLabel}>/100</span>
        </div>
        {dealbreakers.length > 0 && (
          <div style={styles.dealbreakers}>
            {dealbreakers.map((d, i) => (
              <span key={i} style={styles.dealbreaker}>🚫 {d}</span>
            ))}
          </div>
        )}
      </div>

      <div style={styles.content}>
        <h2 style={styles.address}>{property.address}</h2>
        <p style={styles.price}>${property.price?.toLocaleString()}</p>
        
        <div style={styles.meta}>
          <span>{property.beds} beds</span>
          <span>{property.baths} baths</span>
          <span>{property.sqft?.toLocaleString()} sqft</span>
        </div>

        {property.gut_feeling && (
          <div style={styles.gut}>
            Gut Feeling: {property.gut_feeling === 'love' && '😍 Love It'}
            {property.gut_feeling === 'like' && '🙂 Like It'}
            {property.gut_feeling === 'maybe' && '🤔 Maybe'}
            {property.gut_feeling === 'nope' && '🚫 Nope'}
          </div>
        )}

        {property.notes && (
          <div style={styles.notes}>
            <h3>Notes</h3>
            <p>{property.notes}</p>
          </div>
        )}
      </div>
    </div>
  )
}

const styles = {
  container: {
    flex: 1,
    padding: '20px',
    paddingTop: 'env(safe-area-inset-top, 20px)'
  },
  center: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh'
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '20px',
    paddingTop: '10px'
  },
  back: {
    background: 'none',
    border: 'none',
    padding: '10px'
  },
  title: {
    fontSize: '18px',
    fontWeight: 'bold'
  },
  delete: {
    background: 'none',
    border: 'none',
    padding: '10px'
  },
  scoreCard: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '30px',
    background: 'white',
    borderRadius: '16px',
    marginBottom: '20px'
  },
  scoreCircle: {
    width: '120px',
    height: '120px',
    borderRadius: '50%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white'
  },
  scoreNumber: {
    fontSize: '48px',
    fontWeight: 'bold'
  },
  scoreLabel: {
    fontSize: '14px'
  },
  dealbreakers: {
    marginTop: '15px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  dealbreaker: {
    background: '#fed7d7',
    color: '#742a2a',
    padding: '8px 12px',
    borderRadius: '8px',
    fontSize: '14px'
  },
  content: {
    background: 'white',
    borderRadius: '16px',
    padding: '20px'
  },
  address: {
    fontSize: '20px',
    fontWeight: 'bold',
    marginBottom: '8px'
  },
  price: {
    fontSize: '24px',
    color: '#2c5282',
    fontWeight: '600',
    marginBottom: '12px'
  },
  meta: {
    display: 'flex',
    gap: '15px',
    color: '#718096',
    marginBottom: '15px'
  },
  gut: {
    padding: '12px',
    background: '#f7fafc',
    borderRadius: '8px',
    marginBottom: '15px'
  },
  notes: {
    marginTop: '15px'
  }
}

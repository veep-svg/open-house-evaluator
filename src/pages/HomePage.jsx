import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useProperties } from '../hooks/useProperties'
import { calculateScore, getScoreColor, getScoreEmoji } from '../utils/scoring'
import { useConfig } from '../hooks/useConfig'
import { Plus, Home, Filter } from 'lucide-react'

export default function HomePage() {
  const { properties, loading } = useProperties()
  const { config } = useConfig()
  const navigate = useNavigate()

  if (loading) {
    return (
      <div style={styles.center}>
        <div style={styles.spinner}>Loading...</div>
      </div>
    )
  }

  if (properties.length === 0) {
    return (
      <div style={styles.container}>
        <div style={styles.empty}>
          <div style={styles.emptyIcon}>🏠</div>
          <h2>No properties yet</h2>
          <p>Tap + to add your first open house</p>
        </div>
      </div>
    )
  }

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>My Properties</h1>
        <button 
          style={styles.addButton}
          onClick={() => navigate('/new')}
        >
          <Plus size={24} />
        </button>
      </header>

      <div style={styles.list}>
        {properties.map(property => {
          const { score } = calculateScore(property, config)
          const color = getScoreColor(score)
          
          return (
            <div
              key={property.id}
              style={styles.card}
              onClick={() => navigate(`/property/${property.id}`)}
            >
              <div style={styles.cardHeader}>
                <h3 style={styles.address}>{property.address || 'Unknown Address'}</h3>
                <div style={{...styles.scoreBadge, background: color + '20', color}}>
                  {getScoreEmoji(score)} {score}/100
                </div>
              </div>
              <p style={styles.meta}>
                ${property.price?.toLocaleString() || 'N/A'} • 
                {property.beds || 0}bd/{property.baths || 0}ba • 
                {property.sqft?.toLocaleString() || '?'} sqft
              </p>
              {property.gut_feeling && (
                <span style={styles.gutBadge}>
                  {property.gut_feeling === 'love' && '😍'}
                  {property.gut_feeling === 'like' && '🙂'}
                  {property.gut_feeling === 'maybe' && '🤔'}
                  {property.gut_feeling === 'nope' && '🚫'}
                </span>
              )}
            </div>
          )
        })}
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
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
    paddingTop: '10px'
  },
  title: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#2d3748'
  },
  addButton: {
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    background: '#2c5282',
    color: 'white',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  card: {
    background: 'white',
    borderRadius: '16px',
    padding: '20px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    cursor: 'pointer'
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '10px'
  },
  address: {
    fontSize: '18px',
    fontWeight: '600',
    flex: 1,
    marginRight: '10px'
  },
  scoreBadge: {
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '14px',
    fontWeight: '600'
  },
  meta: {
    color: '#718096',
    fontSize: '14px'
  },
  gutBadge: {
    fontSize: '20px',
    marginTop: '8px'
  },
  empty: {
    textAlign: 'center',
    padding: '60px 20px',
    color: '#718096'
  },
  emptyIcon: {
    fontSize: '60px',
    marginBottom: '20px'
  },
  center: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh'
  },
  spinner: {
    color: '#718096'
  }
}

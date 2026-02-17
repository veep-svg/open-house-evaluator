import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useProperties } from '../hooks/useProperties'
import { calculateScore, getScoreColor } from '../utils/scoring'
import { useConfig } from '../hooks/useConfig'

export default function ComparePage() {
  const { properties } = useProperties()
  const { config } = useConfig()
  const navigate = useNavigate()

  const scoredProperties = properties.map(p => ({
    ...p,
    ...calculateScore(p, config)
  })).sort((a, b) => b.score - a.score)

  if (properties.length < 2) {
    return (
      <div style={styles.center}>
        <p>Add at least 2 properties to compare</p>
      </div>
    )
  }

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Compare</h1>
      </header>

      <div style={styles.list}>
        {scoredProperties.map((prop, i) => (
          <div
            key={prop.id}
            style={styles.row}
            onClick={() => navigate(`/property/${prop.id}`)}
          >
            <div style={styles.rank}>#{i + 1}</div>
            <div style={styles.info}>
              <div style={styles.address}>{prop.address}</div>
              <div style={styles.price}>${prop.price?.toLocaleString()}</div>
            </div>
            <div style={{...styles.score, background: getScoreColor(prop.score) + '20', color: getScoreColor(prop.score)}}>
              {prop.score}
            </div>
          </div>
        ))}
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
    paddingTop: '10px',
    marginBottom: '20px'
  },
  title: {
    fontSize: '24px',
    fontWeight: 'bold'
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  row: {
    display: 'flex',
    alignItems: 'center',
    background: 'white',
    padding: '16px',
    borderRadius: '12px',
    cursor: 'pointer'
  },
  rank: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#718096',
    width: '40px'
  },
  info: {
    flex: 1
  },
  address: {
    fontWeight: '600',
    marginBottom: '4px'
  },
  price: {
    color: '#718096',
    fontSize: '14px'
  },
  score: {
    padding: '8px 16px',
    borderRadius: '20px',
    fontWeight: 'bold',
    fontSize: '16px'
  }
}

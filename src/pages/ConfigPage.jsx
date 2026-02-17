import React from 'react'
import { useConfig } from '../hooks/useConfig'

const CONFIG_OPTIONS = [
  { key: 'horizontal-cracks', label: 'Horizontal Foundation Cracks' },
  { key: 'ceiling-stains', label: 'Ceiling Water Stains' },
  { key: 'foundation-water', label: 'Foundation Water/Moisture' },
  { key: 'electrical-capacity', label: 'Electrical Capacity' },
  { key: 'roof-age', label: 'Roof Age/Condition' },
  { key: 'hvac-age', label: 'HVAC Age/Condition' },
  { key: 'floors-level', label: 'Floors Level (Marble Test)' },
  { key: 'doors-stick', label: 'Doors/Windows Sticking' },
  { key: 'neighborhood', label: 'Neighborhood Rating' },
  { key: 'commute-time', label: 'Commute Time' },
  { key: 'noise-level', label: 'Noise Level' },
  { key: 'window-condition', label: 'Window Condition' }
]

export default function ConfigPage() {
  const { config, updateConfig } = useConfig()

  const handleChange = (key, value) => {
    updateConfig({ [key]: value })
  }

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Scoring Preferences</h1>
      </header>

      <p style={styles.intro}>
        Set what's important to you. Dealbreakers will automatically give a property a 0 score.
      </p>

      <div style={styles.list}>
        {CONFIG_OPTIONS.map(({ key, label }) => (
          <div key={key} style={styles.item}>
            <label style={styles.label}>{label}</label>
            <select
              value={config[key] || 'minor'}
              onChange={(e) => handleChange(key, e.target.value)}
              style={styles.select}
            >
              <option value="dealbreaker">🚫 Dealbreaker</option>
              <option value="important">⚠️ Important</option>
              <option value="minor">✓ Minor</option>
            </select>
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
    paddingTop: 'env(safe-area-inset-top, 20px)',
    paddingBottom: '100px'
  },
  header: {
    paddingTop: '10px',
    marginBottom: '15px'
  },
  title: {
    fontSize: '24px',
    fontWeight: 'bold'
  },
  intro: {
    color: '#718096',
    marginBottom: '20px',
    fontSize: '14px'
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  item: {
    background: 'white',
    padding: '16px',
    borderRadius: '12px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  label: {
    fontWeight: '600',
    flex: 1,
    marginRight: '10px'
  },
  select: {
    padding: '8px 12px',
    borderRadius: '8px',
    border: '2px solid #e2e8f0',
    fontSize: '14px',
    background: 'white'
  }
}

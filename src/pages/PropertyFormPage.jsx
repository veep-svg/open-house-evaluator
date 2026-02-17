import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useProperties } from '../hooks/useProperties'
import { calculateScore } from '../utils/scoring'
import { useConfig } from '../hooks/useConfig'
import { Camera, Check } from 'lucide-react'

export default function PropertyFormPage() {
  const navigate = useNavigate()
  const { addProperty } = useProperties()
  const { config } = useConfig()
  const [saving, setSaving] = useState(false)
  const [photos, setPhotos] = useState([])
  
  const [formData, setFormData] = useState({
    address: '',
    price: '',
    sqft: '',
    beds: '',
    baths: '',
    electrical_capacity: '',
    roof_age: '',
    hvac_age: '',
    horizontal_cracks: false,
    ceiling_stains: false,
    floors_level: true,
    doors_stick: false,
    neighborhood_rating: '3',
    gut_feeling: '',
    notes: ''
  })

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handlePhotoCapture = (e) => {
    const files = Array.from(e.target.files)
    const newPhotos = files.map(file => URL.createObjectURL(file))
    setPhotos(prev => [...prev, ...newPhotos])
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)

    const scoreData = calculateScore(formData, config)
    
    const propertyData = {
      ...formData,
      price: parseInt(formData.price) || 0,
      sqft: parseInt(formData.sqft) || 0,
      beds: parseInt(formData.beds) || 0,
      baths: parseInt(formData.baths) || 0,
      score: scoreData.score,
      photos: photos
    }

    const { error } = await addProperty(propertyData)
    if (!error) {
      navigate('/')
    }
    setSaving(false)
  }

  const score = calculateScore(formData, config).score

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <button onClick={() => navigate('/')} style={styles.back}>←</button>
        <h1 style={styles.title}>New Property</h1>
        <div style={{ width: 40 }} />
      </header>

      <form onSubmit={handleSubmit} style={styles.form}>
        {/* Basic Info */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>📍 Basic Info</h2>
          <input
            type="text"
            placeholder="Address"
            value={formData.address}
            onChange={(e) => handleChange('address', e.target.value)}
            style={styles.input}
            required
          />
          <input
            type="number"
            placeholder="Price"
            value={formData.price}
            onChange={(e) => handleChange('price', e.target.value)}
            style={styles.input}
          />
          <div style={styles.row}>
            <input
              type="number"
              placeholder="Beds"
              value={formData.beds}
              onChange={(e) => handleChange('beds', e.target.value)}
              style={styles.input}
            />
            <input
              type="number"
              placeholder="Baths"
              value={formData.baths}
              onChange={(e) => handleChange('baths', e.target.value)}
              style={styles.input}
            />
            <input
              type="number"
              placeholder="Sqft"
              value={formData.sqft}
              onChange={(e) => handleChange('sqft', e.target.value)}
              style={styles.input}
            />
          </div>
        </section>

        {/* Electrical */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>⚡ Electrical</h2>
          <label style={styles.label}>Capacity</label>
          <select
            value={formData.electrical_capacity}
            onChange={(e) => handleChange('electrical_capacity', e.target.value)}
            style={styles.select}
          >
            <option value="">Select...</option>
            <option value="100">100A</option>
            <option value="150">150A</option>
            <option value="200">200A</option>
          </select>
        </section>

        {/* Roof */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>🏚️ Roof</h2>
          <select
            value={formData.roof_age}
            onChange={(e) => handleChange('roof_age', e.target.value)}
            style={styles.select}
          >
            <option value="">Age...</option>
            <option value="new">New (0-5 yrs)</option>
            <option value="good">Good (5-15 yrs)</option>
            <option value="old">Old (15-20 yrs)</option>
            <option value="replace">Needs Replace (20+)</option>
          </select>
        </section>

        {/* HVAC */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>❄️ HVAC</h2>
          <select
            value={formData.hvac_age}
            onChange={(e) => handleChange('hvac_age', e.target.value)}
            style={styles.select}
          >
            <option value="">Age...</option>
            <option value="new">New (0-5 yrs)</option>
            <option value="good">Good (5-10 yrs)</option>
            <option value="old">Old (10-15 yrs)</option>
            <option value="replace">Needs Replace (15+)</option>
          </select>
        </section>

        {/* Foundation - Dealbreakers */}
        <section style={{...styles.section, borderColor: '#fc8181'}}>
          <h2 style={styles.sectionTitle}>🏗️ Foundation</h2>
          
          <div style={styles.criticalItem}>
            <label style={styles.criticalLabel}>Horizontal Cracks?</label>
            <div style={styles.binaryToggle}>
              <button
                type="button"
                style={{
                  ...styles.binaryBtn,
                  background: formData.horizontal_cracks ? '#e53e3e' : '#f7fafc',
                  color: formData.horizontal_cracks ? 'white' : '#2d3748'
                }}
                onClick={() => handleChange('horizontal_cracks', true)}
              >
                YES 🚫
              </button>
              <button
                type="button"
                style={{
                  ...styles.binaryBtn,
                  background: !formData.horizontal_cracks ? '#48bb78' : '#f7fafc',
                  color: !formData.horizontal_cracks ? 'white' : '#2d3748'
                }}
                onClick={() => handleChange('horizontal_cracks', false)}
              >
                NO ✓
              </button>
            </div>
            {config['horizontal-cracks'] === 'dealbreaker' && (
              <span style={styles.dealbreakerTag}>DEALBREAKER</span>
            )}
          </div>
        </section>

        {/* Floors */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>📐 Floors</h2>
          <div style={styles.item}>
            <label>Level? (Marble Test)</label>
            <div style={styles.binaryToggle}>
              <button
                type="button"
                style={{
                  ...styles.binaryBtn,
                  background: formData.floors_level ? '#48bb78' : '#f7fafc',
                  color: formData.floors_level ? 'white' : '#2d3748'
                }}
                onClick={() => handleChange('floors_level', true)}
              >
                Yes ✓
              </button>
              <button
                type="button"
                style={{
                  ...styles.binaryBtn,
                  background: !formData.floors_level ? '#d69e2e' : '#f7fafc',
                  color: !formData.floors_level ? 'white' : '#2d3748'
                }}
                onClick={() => handleChange('floors_level', false)}
              >
                No ⚠️
              </button>
            </div>
          </div>
        </section>

        {/* Water Damage */}
        <section style={{...styles.section, borderColor: '#fc8181'}}>
          <h2 style={styles.sectionTitle}>💧 Water Damage</h2>
          <div style={styles.criticalItem}>
            <label style={styles.criticalLabel}>Ceiling Stains?</label>
            <div style={styles.binaryToggle}>
              <button
                type="button"
                style={{
                  ...styles.binaryBtn,
                  background: formData.ceiling_stains ? '#e53e3e' : '#f7fafc',
                  color: formData.ceiling_stains ? 'white' : '#2d3748'
                }}
                onClick={() => handleChange('ceiling_stains', true)}
              >
                YES 🚫
              </button>
              <button
                type="button"
                style={{
                  ...styles.binaryBtn,
                  background: !formData.ceiling_stains ? '#48bb78' : '#f7fafc',
                  color: !formData.ceiling_stains ? 'white' : '#2d3748'
                }}
                onClick={() => handleChange('ceiling_stains', false)}
              >
                NO ✓
              </button>
            </div>
            {config['ceiling-stains'] === 'dealbreaker' && (
              <span style={styles.dealbreakerTag}>DEALBREAKER</span>
            )}
          </div>
        </section>

        {/* Doors/Windows */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>🚪 Doors/Windows</h2>
          <div style={styles.item}>
            <label>Doors/Windows Stick?</label>
            <div style={styles.binaryToggle}>
              <button
                type="button"
                style={{
                  ...styles.binaryBtn,
                  background: formData.doors_stick ? '#d69e2e' : '#f7fafc',
                  color: formData.doors_stick ? 'white' : '#2d3748'
                }}
                onClick={() => handleChange('doors_stick', true)}
              >
                Yes ⚠️
              </button>
              <button
                type="button"
                style={{
                  ...styles.binaryBtn,
                  background: !formData.doors_stick ? '#48bb78' : '#f7fafc',
                  color: !formData.doors_stick ? 'white' : '#2d3748'
                }}
                onClick={() => handleChange('doors_stick', false)}
              >
                No ✓
              </button>
            </div>
          </div>
        </section>

        {/* Location */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>📍 Location</h2>
          <label style={styles.label}>Neighborhood Rating</label>
          <div style={styles.stars}>
            {[1, 2, 3, 4, 5].map(star => (
              <button
                key={star}
                type="button"
                style={{
                  ...styles.star,
                  color: star <= parseInt(formData.neighborhood_rating) ? '#ecc94b' : '#cbd5e0'
                }}
                onClick={() => handleChange('neighborhood_rating', star.toString())}
              >
                ★
              </button>
            ))}
          </div>
        </section>

        {/* Gut Feeling */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>💭 Gut Feeling</h2>
          <div style={styles.gutButtons}>
            {[
              { val: 'love', emoji: '😍', label: 'Love It' },
              { val: 'like', emoji: '🙂', label: 'Like It' },
              { val: 'maybe', emoji: '🤔', label: 'Maybe' },
              { val: 'nope', emoji: '🚫', label: 'Nope' }
            ].map(({ val, emoji, label }) => (
              <button
                key={val}
                type="button"
                style={{
                  ...styles.gutBtn,
                  background: formData.gut_feeling === val ? '#2c5282' : '#f7fafc',
                  color: formData.gut_feeling === val ? 'white' : '#2d3748'
                }}
                onClick={() => handleChange('gut_feeling', val)}
              >
                <span style={{ fontSize: '24px' }}>{emoji}</span>
                <span style={{ fontSize: '12px' }}>{label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Score Preview */}
        <div style={styles.scorePreview}>
          <div style={styles.scoreCircle}>
            <span style={styles.scoreNumber}>{score}</span>
            <span style={styles.scoreLabel}>/100</span>
          </div>
        </div>

        {/* Photos */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>📸 Photos</h2>
          <label style={styles.photoButton}>
            <Camera size={20} />
            <span>Take Photos</span>
            <input
              type="file"
              accept="image/*"
              capture="environment"
              multiple
              onChange={handlePhotoCapture}
              style={{ display: 'none' }}
            />
          </label>
          <div style={styles.photoGrid}>
            {photos.map((photo, i) => (
              <img key={i} src={photo} style={styles.photoThumb} alt="" />
            ))}
          </div>
        </section>

        {/* Notes */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>📝 Notes</h2>
          <textarea
            placeholder="Additional observations..."
            value={formData.notes}
            onChange={(e) => handleChange('notes', e.target.value)}
            style={styles.textarea}
            rows={4}
          />
        </section>

        <button 
          type="submit" 
          style={styles.submitButton}
          disabled={saving}
        >
          {saving ? 'Saving...' : 'Save Property'}
        </button>
      </form>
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
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '20px',
    paddingTop: '10px'
  },
  back: {
    fontSize: '24px',
    background: 'none',
    border: 'none',
    width: '40px'
  },
  title: {
    fontSize: '20px',
    fontWeight: 'bold'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  section: {
    background: 'white',
    borderRadius: '16px',
    padding: '20px',
    border: '2px solid transparent'
  },
  sectionTitle: {
    fontSize: '18px',
    fontWeight: '600',
    marginBottom: '15px',
    color: '#2c5282'
  },
  input: {
    width: '100%',
    padding: '14px',
    border: '2px solid #e2e8f0',
    borderRadius: '12px',
    fontSize: '16px',
    marginBottom: '10px'
  },
  select: {
    width: '100%',
    padding: '14px',
    border: '2px solid #e2e8f0',
    borderRadius: '12px',
    fontSize: '16px',
    background: 'white'
  },
  row: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '10px'
  },
  label: {
    display: 'block',
    fontWeight: '600',
    marginBottom: '8px'
  },
  item: {
    marginBottom: '15px'
  },
  criticalItem: {
    background: '#fff5f5',
    padding: '15px',
    borderRadius: '12px',
    border: '2px solid #fc8181'
  },
  criticalLabel: {
    fontWeight: '700',
    color: '#c53030',
    display: 'block',
    marginBottom: '10px'
  },
  binaryToggle: {
    display: 'flex',
    gap: '10px'
  },
  binaryBtn: {
    flex: 1,
    padding: '12px',
    border: '2px solid #e2e8f0',
    borderRadius: '10px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer'
  },
  dealbreakerTag: {
    display: 'inline-block',
    background: '#e53e3e',
    color: 'white',
    padding: '4px 10px',
    borderRadius: '4px',
    fontSize: '11px',
    fontWeight: 'bold',
    marginTop: '10px'
  },
  stars: {
    display: 'flex',
    gap: '10px'
  },
  star: {
    fontSize: '32px',
    background: 'none',
    border: 'none',
    cursor: 'pointer'
  },
  gutButtons: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '10px'
  },
  gutBtn: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '15px',
    border: '2px solid #e2e8f0',
    borderRadius: '12px',
    cursor: 'pointer',
    gap: '5px'
  },
  scorePreview: {
    display: 'flex',
    justifyContent: 'center',
    padding: '20px'
  },
  scoreCircle: {
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #2c5282, #4299e1)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white'
  },
  scoreNumber: {
    fontSize: '36px',
    fontWeight: 'bold'
  },
  scoreLabel: {
    fontSize: '12px'
  },
  photoButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    padding: '15px',
    background: '#f7fafc',
    border: '2px dashed #cbd5e0',
    borderRadius: '12px',
    cursor: 'pointer'
  },
  photoGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '10px',
    marginTop: '15px'
  },
  photoThumb: {
    width: '100%',
    height: '80px',
    objectFit: 'cover',
    borderRadius: '8px'
  },
  textarea: {
    width: '100%',
    padding: '14px',
    border: '2px solid #e2e8f0',
    borderRadius: '12px',
    fontSize: '16px',
    resize: 'vertical'
  },
  submitButton: {
    width: '100%',
    padding: '18px',
    background: '#2c5282',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontSize: '18px',
    fontWeight: '600',
    cursor: 'pointer',
    marginTop: '20px',
    marginBottom: '40px'
  }
}

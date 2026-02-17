// Scoring calculation based on config
export function calculateScore(property, config) {
  let score = 50 // Base score
  const dealbreakers = []

  // Check dealbreakers first
  if (config['horizontal-cracks'] === 'dealbreaker' && property.horizontal_cracks) {
    dealbreakers.push('Horizontal foundation cracks')
  }
  if (config['ceiling-stains'] === 'dealbreaker' && property.ceiling_stains) {
    dealbreakers.push('Ceiling water stains')
  }
  if (config['foundation-water'] === 'dealbreaker' && property.foundation_water) {
    dealbreakers.push('Foundation water/moisture')
  }

  if (dealbreakers.length > 0) {
    return { score: 0, dealbreakers, rating: 'dealbreaker' }
  }

  // Electrical scoring
  const elecCap = property.electrical_capacity
  if (elecCap === '200') score += 10
  else if (elecCap === '150') score += 5
  else if (elecCap === '100') score -= 5

  // Roof scoring
  const roofAge = property.roof_age
  if (roofAge === 'new') score += 10
  else if (roofAge === 'good') score += 5
  else if (roofAge === 'old') score -= 5
  else if (roofAge === 'replace') score -= 15

  // HVAC scoring
  const hvacAge = property.hvac_age
  if (hvacAge === 'new') score += 10
  else if (hvacAge === 'good') score += 5
  else if (hvacAge === 'old') score -= 5
  else if (hvacAge === 'replace') score -= 15

  // Floors level
  if (property.floors_level) score += 5
  else score -= 10

  // Windows
  const windows = property.windows_condition
  if (windows === 'new') score += 5
  else if (windows === 'replace') score -= 5

  // Neighborhood rating (1-5)
  if (property.neighborhood_rating) {
    score += (parseInt(property.neighborhood_rating) - 3) * 3
  }

  // Doors sticking
  if (property.doors_stick) score -= 5

  // Gut feeling bonus
  const gut = property.gut_feeling
  if (gut === 'love') score += 10
  else if (gut === 'like') score += 5
  else if (gut === 'nope') score = Math.min(score, 30)

  // Clamp score
  score = Math.max(0, Math.min(100, score))

  // Determine rating
  let rating = 'poor'
  if (score >= 80) rating = 'excellent'
  else if (score >= 60) rating = 'good'
  else if (score >= 40) rating = 'fair'

  return { score, dealbreakers: [], rating }
}

export function getScoreColor(score) {
  if (score >= 80) return '#48bb78'
  if (score >= 60) return '#ecc94b'
  if (score >= 40) return '#ed8936'
  return '#e53e3e'
}

export function getScoreEmoji(score) {
  if (score >= 80) return '🟢'
  if (score >= 60) return '🟡'
  if (score >= 40) return '🟠'
  return '🔴'
}

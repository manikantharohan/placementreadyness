import { createAnalysisEntry, validateAnalysisEntry } from './schema'

const STORAGE_KEY = 'placement_readiness_history'

export function saveAnalysis(analysisData) {
  const history = getHistory()
  const standardizedEntry = createAnalysisEntry({
    ...analysisData,
    createdAt: new Date().toISOString()
  })
  
  history.unshift(standardizedEntry) // Add to beginning
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history))
  
  return standardizedEntry
}

export function getHistory() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return []
    
    const parsed = JSON.parse(stored)
    if (!Array.isArray(parsed)) return []
    
    // Validate and filter out corrupted entries
    const validEntries = []
    let hasCorrupted = false
    
    parsed.forEach((entry, index) => {
      try {
        const standardized = createAnalysisEntry(entry)
        if (validateAnalysisEntry(standardized)) {
          validEntries.push(standardized)
        } else {
          hasCorrupted = true
          console.warn(`Skipping invalid entry at index ${index}`)
        }
      } catch (error) {
        hasCorrupted = true
        console.warn(`Error processing entry at index ${index}:`, error)
      }
    })
    
    // Save cleaned history if corrupted entries were found
    if (hasCorrupted && validEntries.length !== parsed.length) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(validEntries))
    }
    
    return validEntries
  } catch (error) {
    console.error('Error reading history:', error)
    // If storage is completely corrupted, clear it
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch (e) {
      // Ignore
    }
    return []
  }
}

export function getAnalysisById(id) {
  const history = getHistory()
  const entry = history.find(e => e.id === id)
  
  if (!entry) return null
  
  // Ensure entry is standardized
  try {
    return createAnalysisEntry(entry)
  } catch (error) {
    console.error('Error standardizing entry:', error)
    return null
  }
}

export function deleteAnalysis(id) {
  const history = getHistory()
  const filtered = history.filter(entry => entry.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
}

export function clearHistory() {
  localStorage.removeItem(STORAGE_KEY)
}

export function updateAnalysis(id, updates) {
  const history = getHistory()
  const index = history.findIndex(entry => entry.id === id)
  if (index !== -1) {
    const existing = history[index]
    
    // Handle score updates
    if ('updatedReadinessScore' in updates || 'finalScore' in updates) {
      updates.finalScore = updates.updatedReadinessScore || updates.finalScore || existing.finalScore
      updates.updatedAt = new Date().toISOString()
    }
    
    // Handle skillConfidenceMap updates
    if ('skillConfidenceMap' in updates) {
      updates.skillConfidenceMap = { ...existing.skillConfidenceMap, ...updates.skillConfidenceMap }
    }
    
    // Standardize the updated entry
    const updated = createAnalysisEntry({ ...existing, ...updates })
    history[index] = updated
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history))
    return updated
  }
  return null
}

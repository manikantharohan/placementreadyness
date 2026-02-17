const CHECKLIST_STORAGE_KEY = 'prp_test_checklist'

const DEFAULT_CHECKLIST = [
  {
    id: 'jd-validation',
    label: 'JD required validation works',
    checked: false,
    hint: 'Try to analyze without JD text - button should be disabled'
  },
  {
    id: 'short-jd-warning',
    label: 'Short JD warning shows for <200 chars',
    checked: false,
    hint: 'Enter JD with <200 characters - warning should appear'
  },
  {
    id: 'skills-extraction',
    label: 'Skills extraction groups correctly',
    checked: false,
    hint: 'Analyze JD with React, DSA, SQL - verify skills grouped by category'
  },
  {
    id: 'round-mapping',
    label: 'Round mapping changes based on company + skills',
    checked: false,
    hint: 'Test Enterprise (Amazon) vs Startup (Unknown) - rounds should differ'
  },
  {
    id: 'score-calculation',
    label: 'Score calculation is deterministic',
    checked: false,
    hint: 'Analyze same JD twice - baseScore should be identical'
  },
  {
    id: 'skill-toggles',
    label: 'Skill toggles update score live',
    checked: false,
    hint: 'Mark skills as "I know" - score should increase immediately'
  },
  {
    id: 'persistence',
    label: 'Changes persist after refresh',
    checked: false,
    hint: 'Toggle skills, refresh page - changes should remain'
  },
  {
    id: 'history-save-load',
    label: 'History saves and loads correctly',
    checked: false,
    hint: 'Create analysis, check History page - entry should appear'
  },
  {
    id: 'export-buttons',
    label: 'Export buttons copy the correct content',
    checked: false,
    hint: 'Click copy buttons - paste and verify content matches'
  },
  {
    id: 'no-console-errors',
    label: 'No console errors on core pages',
    checked: false,
    hint: 'Open browser console, navigate pages - check for errors'
  }
]

export function getTestChecklist() {
  try {
    const stored = localStorage.getItem(CHECKLIST_STORAGE_KEY)
    if (stored) {
      const parsed = JSON.parse(stored)
      if (Array.isArray(parsed) && parsed.length === DEFAULT_CHECKLIST.length) {
        return parsed
      }
    }
  } catch (error) {
    console.error('Error reading test checklist:', error)
  }
  
  // Return default if nothing stored or corrupted
  return DEFAULT_CHECKLIST.map(item => ({ ...item }))
}

export function updateTestChecklist(checklist) {
  try {
    localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checklist))
    return true
  } catch (error) {
    console.error('Error saving test checklist:', error)
    return false
  }
}

export function toggleTestItem(id) {
  const checklist = getTestChecklist()
  const updated = checklist.map(item => 
    item.id === id ? { ...item, checked: !item.checked } : item
  )
  updateTestChecklist(updated)
  return updated
}

export function resetTestChecklist() {
  const reset = DEFAULT_CHECKLIST.map(item => ({ ...item, checked: false }))
  updateTestChecklist(reset)
  return reset
}

export function getTestsPassed() {
  const checklist = getTestChecklist()
  return checklist.filter(item => item.checked).length
}

export function getAllTestsPassed() {
  const checklist = getTestChecklist()
  return checklist.every(item => item.checked)
}

export function getTotalTests() {
  return DEFAULT_CHECKLIST.length
}

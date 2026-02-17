const SUBMISSION_STORAGE_KEY = 'prp_final_submission'

const DEFAULT_SUBMISSION = {
  lovableProjectLink: '',
  githubRepoLink: '',
  deployedUrl: '',
  submittedAt: null
}

export function getSubmission() {
  try {
    const stored = localStorage.getItem(SUBMISSION_STORAGE_KEY)
    if (stored) {
      const parsed = JSON.parse(stored)
      return {
        ...DEFAULT_SUBMISSION,
        ...parsed
      }
    }
  } catch (error) {
    console.error('Error reading submission:', error)
  }
  
  return { ...DEFAULT_SUBMISSION }
}

export function saveSubmission(submission) {
  try {
    const toSave = {
      ...submission,
      submittedAt: submission.submittedAt || new Date().toISOString()
    }
    localStorage.setItem(SUBMISSION_STORAGE_KEY, JSON.stringify(toSave))
    return true
  } catch (error) {
    console.error('Error saving submission:', error)
    return false
  }
}

export function validateUrl(url) {
  if (!url || typeof url !== 'string') {
    return { valid: false, error: 'URL is required' }
  }
  
  const trimmed = url.trim()
  if (trimmed.length === 0) {
    return { valid: false, error: 'URL cannot be empty' }
  }
  
  try {
    const urlObj = new URL(trimmed)
    // Check for valid protocol
    if (!['http:', 'https:'].includes(urlObj.protocol)) {
      return { valid: false, error: 'URL must start with http:// or https://' }
    }
    return { valid: true, error: null }
  } catch (error) {
    return { valid: false, error: 'Invalid URL format' }
  }
}

export function hasAllSubmissionLinks() {
  const submission = getSubmission()
  return (
    submission.lovableProjectLink &&
    submission.githubRepoLink &&
    submission.deployedUrl &&
    validateUrl(submission.lovableProjectLink).valid &&
    validateUrl(submission.githubRepoLink).valid &&
    validateUrl(submission.deployedUrl).valid
  )
}

export function getSubmissionStatus() {
  // Check all conditions for "Shipped" status
  const { getAllTestsPassed } = require('./testChecklist')
  const { getAllStepsCompleted } = require('./steps')
  
  const allTestsPassed = getAllTestsPassed()
  const allLinksProvided = hasAllSubmissionLinks()
  const allStepsCompleted = getAllStepsCompleted()
  
  return {
    allTestsPassed,
    allLinksProvided,
    allStepsCompleted,
    canShip: allTestsPassed && allLinksProvided && allStepsCompleted
  }
}

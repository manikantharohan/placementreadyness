const STEPS_STORAGE_KEY = 'prp_steps_completion'

const DEFAULT_STEPS = [
  { id: 'step-1', name: 'Project Setup', completed: false },
  { id: 'step-2', name: 'Design System', completed: false },
  { id: 'step-3', name: 'Core Features', completed: false },
  { id: 'step-4', name: 'JD Analysis Engine', completed: false },
  { id: 'step-5', name: 'Interactive Features', completed: false },
  { id: 'step-6', name: 'Company Intel', completed: false },
  { id: 'step-7', name: 'Data Hardening', completed: false },
  { id: 'step-8', name: 'Test Checklist', completed: false }
]

export function getSteps() {
  try {
    const stored = localStorage.getItem(STEPS_STORAGE_KEY)
    if (stored) {
      const parsed = JSON.parse(stored)
      if (Array.isArray(parsed) && parsed.length === DEFAULT_STEPS.length) {
        return parsed
      }
    }
  } catch (error) {
    console.error('Error reading steps:', error)
  }
  
  return DEFAULT_STEPS.map(step => ({ ...step }))
}

export function updateStep(stepId, completed) {
  const steps = getSteps()
  const updated = steps.map(step => 
    step.id === stepId ? { ...step, completed } : step
  )
  
  try {
    localStorage.setItem(STEPS_STORAGE_KEY, JSON.stringify(updated))
    return updated
  } catch (error) {
    console.error('Error updating steps:', error)
    return steps
  }
}

export function getAllStepsCompleted() {
  const steps = getSteps()
  return steps.every(step => step.completed)
}

export function getCompletedStepsCount() {
  const steps = getSteps()
  return steps.filter(step => step.completed).length
}

export function getTotalSteps() {
  return DEFAULT_STEPS.length
}

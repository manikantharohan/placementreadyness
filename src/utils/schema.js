/**
 * Standardized Analysis Entry Schema
 * Ensures consistent data structure across the application
 */

export function createAnalysisEntry(data) {
  const now = new Date().toISOString()
  
  // Standardize extractedSkills structure
  const standardizedSkills = standardizeExtractedSkills(data.extractedSkills || {})
  
  // Standardize roundMapping
  const standardizedRoundMapping = standardizeRoundMapping(data.roundMapping || [])
  
  // Standardize checklist
  const standardizedChecklist = standardizeChecklist(data.checklist || {})
  
  // Standardize 7-day plan
  const standardizedPlan = standardizePlan(data.plan || {})
  
  // Ensure questions is an array
  const questions = Array.isArray(data.questions) ? data.questions : []
  
  // Ensure scores are numbers
  const baseScore = typeof data.readinessScore === 'number' ? data.readinessScore : 0
  const finalScore = typeof data.updatedReadinessScore === 'number' 
    ? data.updatedReadinessScore 
    : baseScore
  
  // Ensure skillConfidenceMap is an object
  const skillConfidenceMap = typeof data.skillConfidenceMap === 'object' && data.skillConfidenceMap !== null
    ? data.skillConfidenceMap
    : {}
  
  return {
    id: data.id || Date.now().toString(),
    createdAt: data.createdAt || now,
    updatedAt: data.updatedAt || now,
    company: typeof data.company === 'string' ? data.company : '',
    role: typeof data.role === 'string' ? data.role : '',
    jdText: typeof data.jdText === 'string' ? data.jdText : '',
    extractedSkills: standardizedSkills,
    roundMapping: standardizedRoundMapping,
    checklist: standardizedChecklist,
    plan7Days: standardizedPlan,
    questions,
    baseScore,
    skillConfidenceMap,
    finalScore,
    // Keep companyIntel for backward compatibility
    companyIntel: data.companyIntel || null
  }
}

function standardizeExtractedSkills(skills) {
  // If it's the old format with categories, convert it
  if (skills.categories && typeof skills.categories === 'object') {
    const standardized = {
      coreCS: [],
      languages: [],
      web: [],
      data: [],
      cloud: [],
      testing: [],
      other: []
    }
    
    // Map old category names to new structure
    const categoryMap = {
      'Core CS': 'coreCS',
      'Languages': 'languages',
      'Web': 'web',
      'Data': 'data',
      'Cloud/DevOps': 'cloud',
      'Testing': 'testing'
    }
    
    Object.entries(skills.categories).forEach(([category, value]) => {
      const mappedCategory = categoryMap[category] || 'other'
      const skillList = Array.isArray(value.skills) ? value.skills : (Array.isArray(value) ? value : [])
      standardized[mappedCategory] = [...new Set(skillList)]
    })
    
    // If no skills detected, add default to "other"
    const hasAnySkills = Object.values(standardized).some(arr => arr.length > 0)
    if (!hasAnySkills) {
      standardized.other = ['Communication', 'Problem solving', 'Basic coding', 'Projects']
    }
    
    return standardized
  }
  
  // If already standardized format, ensure all fields exist
  return {
    coreCS: Array.isArray(skills.coreCS) ? skills.coreCS : [],
    languages: Array.isArray(skills.languages) ? skills.languages : [],
    web: Array.isArray(skills.web) ? skills.web : [],
    data: Array.isArray(skills.data) ? skills.data : [],
    cloud: Array.isArray(skills.cloud) ? skills.cloud : [],
    testing: Array.isArray(skills.testing) ? skills.testing : [],
    other: Array.isArray(skills.other) ? skills.other : []
  }
}

function standardizeRoundMapping(roundMapping) {
  if (!Array.isArray(roundMapping)) return []
  
  return roundMapping.map(round => ({
    roundTitle: round.name || round.roundTitle || `Round ${round.round || ''}`,
    focusAreas: Array.isArray(round.focus) 
      ? round.focus 
      : (round.focus ? [round.focus] : []),
    whyItMatters: round.whyMatters || round.description || ''
  }))
}

function standardizeChecklist(checklist) {
  if (typeof checklist !== 'object' || checklist === null) return []
  
  return Object.entries(checklist).map(([roundTitle, items]) => ({
    roundTitle,
    items: Array.isArray(items) ? items : []
  }))
}

function standardizePlan(plan) {
  if (typeof plan !== 'object' || plan === null) return []
  
  return Object.entries(plan).map(([day, tasks]) => ({
    day,
    focus: day.split(':')[1]?.trim() || '',
    tasks: Array.isArray(tasks) ? tasks : []
  }))
}

export function validateAnalysisEntry(entry) {
  if (!entry || typeof entry !== 'object') return false
  
  // Required fields
  const requiredFields = ['id', 'createdAt', 'jdText', 'extractedSkills', 'checklist', 'plan7Days', 'questions', 'baseScore', 'finalScore']
  
  for (const field of requiredFields) {
    if (!(field in entry)) {
      return false
    }
  }
  
  // Type checks
  if (typeof entry.id !== 'string') return false
  if (typeof entry.createdAt !== 'string') return false
  if (typeof entry.jdText !== 'string') return false
  if (typeof entry.baseScore !== 'number') return false
  if (typeof entry.finalScore !== 'number') return false
  if (!Array.isArray(entry.questions)) return false
  if (!Array.isArray(entry.checklist)) return false
  if (!Array.isArray(entry.plan7Days)) return false
  
  return true
}

export function getStandardizedSkillsForDisplay(standardizedSkills) {
  // Convert standardized format back to display format for UI components
  const categoryMap = {
    coreCS: { name: 'Core CS', color: 'bg-blue-100 text-blue-800' },
    languages: { name: 'Languages', color: 'bg-green-100 text-green-800' },
    web: { name: 'Web', color: 'bg-purple-100 text-purple-800' },
    data: { name: 'Data', color: 'bg-yellow-100 text-yellow-800' },
    cloud: { name: 'Cloud/DevOps', color: 'bg-orange-100 text-orange-800' },
    testing: { name: 'Testing', color: 'bg-pink-100 text-pink-800' },
    other: { name: 'Other', color: 'bg-gray-100 text-gray-800' }
  }
  
  const categories = {}
  const allSkills = []
  
  Object.entries(standardizedSkills).forEach(([key, skills]) => {
    if (Array.isArray(skills) && skills.length > 0) {
      const categoryInfo = categoryMap[key] || categoryMap.other
      categories[categoryInfo.name] = {
        skills,
        color: categoryInfo.color
      }
      allSkills.push(...skills)
    }
  })
  
  return {
    categories,
    skills: [...new Set(allSkills)],
    hasSkills: Object.keys(categories).length > 0
  }
}

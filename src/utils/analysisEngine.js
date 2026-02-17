import { extractSkills, getDefaultStack } from './skillExtraction'
import { getCompanyIntel, generateRoundMapping } from './companyIntel'

export function generateChecklist(extractedSkills) {
  // Handle both old format (categories) and new format (standardized)
  const hasSkills = extractedSkills.hasSkills !== false && 
    (extractedSkills.categories || 
     (extractedSkills.coreCS && extractedSkills.coreCS.length > 0) ||
     (extractedSkills.languages && extractedSkills.languages.length > 0) ||
     (extractedSkills.web && extractedSkills.web.length > 0) ||
     (extractedSkills.data && extractedSkills.data.length > 0) ||
     (extractedSkills.cloud && extractedSkills.cloud.length > 0) ||
     (extractedSkills.testing && extractedSkills.testing.length > 0))
  
  const categories = hasSkills && extractedSkills.categories 
    ? extractedSkills.categories 
    : getDefaultStack()
  const categoryNames = Object.keys(categories)

  const checklist = {
    'Round 1: Aptitude / Basics': [
      'Review basic mathematics and logical reasoning',
      'Practice quantitative aptitude questions',
      'Prepare for verbal reasoning tests',
      'Time management practice for aptitude rounds',
      'Mock aptitude tests (at least 3-5)',
      'Review common aptitude patterns',
      'Prepare for coding basics if required',
      'Brush up on fundamental concepts'
    ],
    'Round 2: DSA + Core CS': [],
    'Round 3: Tech Interview (Projects + Stack)': [],
    'Round 4: Managerial / HR': [
      'Prepare STAR method examples',
      'Review your resume thoroughly',
      'Prepare questions to ask interviewer',
      'Practice behavioral questions',
      'Research company culture and values',
      'Prepare salary negotiation points',
      'Review your career goals',
      'Prepare for "Tell me about yourself"'
    ]
  }

  // Round 2: DSA + Core CS
  const round2Items = []
  if (categoryNames.includes('Core CS')) {
    round2Items.push('Review Data Structures: Arrays, Linked Lists, Trees, Graphs')
    round2Items.push('Practice Algorithm patterns: Two Pointers, Sliding Window, DFS, BFS')
    round2Items.push('Solve 20+ medium difficulty DSA problems')
    round2Items.push('Review time and space complexity analysis')
  }
  if (categoryNames.includes('Languages')) {
    round2Items.push(`Master ${categories['Languages']?.skills[0] || 'your primary'} language syntax`)
    round2Items.push('Practice coding on whiteboard/online editor')
  }
  if (categoryNames.includes('Core CS')) {
    round2Items.push('Review OOP concepts: Inheritance, Polymorphism, Encapsulation')
    round2Items.push('Understand DBMS fundamentals: Normalization, Indexing, Transactions')
  }
  if (round2Items.length === 0) {
    round2Items.push('Review basic programming concepts')
    round2Items.push('Practice problem-solving approach')
  }
  checklist['Round 2: DSA + Core CS'] = round2Items.slice(0, 8)

  // Round 3: Tech Interview
  const round3Items = []
  if (categoryNames.includes('Web')) {
    round3Items.push('Prepare React/Node.js project explanations')
    round3Items.push('Review REST API design principles')
    if (categories['Web']?.skills.some(s => s.toLowerCase().includes('react'))) {
      round3Items.push('Review React hooks, state management, lifecycle')
    }
    if (categories['Web']?.skills.some(s => s.toLowerCase().includes('node'))) {
      round3Items.push('Review Node.js event loop, async patterns')
    }
  }
  if (categoryNames.includes('Data')) {
    round3Items.push('Review database design and query optimization')
    round3Items.push(`Prepare examples using ${categories['Data']?.skills[0] || 'SQL'}`)
  }
  if (categoryNames.includes('Cloud/DevOps')) {
    round3Items.push('Review cloud architecture patterns')
    round3Items.push('Prepare deployment and CI/CD examples')
  }
  if (categoryNames.includes('Languages')) {
    round3Items.push(`Deep dive into ${categories['Languages']?.skills[0] || 'programming'} language internals`)
  }
  round3Items.push('Prepare 2-3 project walkthroughs with technical details')
  round3Items.push('Review system design basics (if applicable)')
  round3Items.push('Prepare for "Explain your projects" questions')
  if (round3Items.length < 5) {
    round3Items.push('Review your GitHub repositories')
    round3Items.push('Prepare technical challenges you solved')
  }
  checklist['Round 3: Tech Interview (Projects + Stack)'] = round3Items.slice(0, 8)

  return checklist
}

export function generate7DayPlan(extractedSkills) {
  // Handle both old format (categories) and new format (standardized)
  const hasSkills = extractedSkills.hasSkills !== false && 
    (extractedSkills.categories || 
     (extractedSkills.coreCS && extractedSkills.coreCS.length > 0) ||
     (extractedSkills.languages && extractedSkills.languages.length > 0) ||
     (extractedSkills.web && extractedSkills.web.length > 0) ||
     (extractedSkills.data && extractedSkills.data.length > 0) ||
     (extractedSkills.cloud && extractedSkills.cloud.length > 0) ||
     (extractedSkills.testing && extractedSkills.testing.length > 0))
  
  const categories = hasSkills && extractedSkills.categories 
    ? extractedSkills.categories 
    : getDefaultStack()
  const categoryNames = Object.keys(categories)
  const hasReact = extractedSkills.skills.some(s => s.toLowerCase().includes('react'))
  const hasDSA = categoryNames.includes('Core CS')
  const hasWeb = categoryNames.includes('Web')
  const hasData = categoryNames.includes('Data')

  const plan = {
    'Day 1-2: Basics + Core CS': [
      'Review fundamental CS concepts',
      hasDSA ? 'Start with Arrays and Linked Lists problems' : 'Review basic programming concepts',
      'Practice 5-10 easy coding problems',
      'Review OOP principles',
      hasData ? 'Review SQL basics and practice queries' : 'Review database fundamentals',
      'Set up coding environment',
      'Create study schedule for the week'
    ],
    'Day 3-4: DSA + Coding Practice': [
      hasDSA ? 'Practice Trees and Graphs problems' : 'Focus on problem-solving patterns',
      'Solve 15-20 medium difficulty problems',
      'Review time complexity analysis',
      'Practice coding on whiteboard/online editor',
      'Review common algorithm patterns',
      'Take mock coding tests',
      'Identify weak areas and focus on them'
    ],
    'Day 5: Project + Resume Alignment': [
      'Review all your projects in detail',
      hasWeb ? 'Prepare React/Node.js project explanations' : 'Prepare project walkthroughs',
      'Align resume points with JD requirements',
      'Update GitHub repositories',
      'Prepare STAR method examples for projects',
      'Review technical decisions in your projects',
      'Prepare to explain project architecture'
    ],
    'Day 6: Mock Interview Questions': [
      'Practice common interview questions',
      hasReact ? 'Review React state management and hooks' : 'Review core technology concepts',
      'Prepare for system design questions (if applicable)',
      'Practice explaining code solutions',
      'Review behavioral questions',
      'Take 1-2 mock interviews',
      'Prepare questions to ask interviewer'
    ],
    'Day 7: Revision + Weak Areas': [
      'Revise all key concepts',
      'Focus on identified weak areas',
      'Solve 5-10 problems from weak topics',
      'Review your notes and cheat sheets',
      'Final mock test',
      'Prepare for interview day',
      'Get good rest and stay confident'
    ]
  }

  return plan
}

export function generateInterviewQuestions(extractedSkills) {
  // Get skills from either format
  const skills = extractedSkills.skills || []
  const hasSkills = skills.length > 0 || 
    (extractedSkills.coreCS && extractedSkills.coreCS.length > 0) ||
    (extractedSkills.languages && extractedSkills.languages.length > 0) ||
    (extractedSkills.web && extractedSkills.web.length > 0) ||
    (extractedSkills.data && extractedSkills.data.length > 0) ||
    (extractedSkills.cloud && extractedSkills.cloud.length > 0) ||
    (extractedSkills.testing && extractedSkills.testing.length > 0)
  
  const questions = []

  // DSA Questions
  if (skills.some(s => s.toLowerCase().includes('dsa') || s.toLowerCase().includes('data structure'))) {
    questions.push('How would you optimize search in sorted data? Compare binary search vs linear search.')
    questions.push('Explain time complexity of common sorting algorithms. When would you use each?')
  }

  // SQL Questions
  if (skills.some(s => s.toLowerCase().includes('sql'))) {
    questions.push('Explain database indexing and when it helps. What are the trade-offs?')
    questions.push('What is the difference between INNER JOIN and LEFT JOIN? Provide examples.')
  }

  // React Questions
  if (skills.some(s => s.toLowerCase().includes('react'))) {
    questions.push('Explain React state management options. When would you use Context vs Redux?')
    questions.push('What are React hooks? Explain useEffect and useState with examples.')
    questions.push('How does React Virtual DOM work? What are the benefits?')
  }

  // Node.js Questions
  if (skills.some(s => s.toLowerCase().includes('node'))) {
    questions.push('Explain Node.js event loop. How does it handle asynchronous operations?')
    questions.push('What is the difference between callbacks, promises, and async/await?')
  }

  // System Design
  if (skills.some(s => s.toLowerCase().includes('system design'))) {
    questions.push('How would you design a URL shortener like bit.ly? Discuss scalability.')
    questions.push('Explain load balancing strategies. When would you use each approach?')
  }

  // Database Questions
  if (skills.some(s => s.toLowerCase().includes('mongodb') || s.toLowerCase().includes('postgresql'))) {
    questions.push('Compare SQL vs NoSQL databases. When would you choose each?')
    questions.push('Explain database normalization. What are the normal forms?')
  }

  // Cloud/DevOps
  if (skills.some(s => s.toLowerCase().includes('aws') || s.toLowerCase().includes('docker'))) {
    questions.push('Explain microservices architecture. What are the benefits and challenges?')
    questions.push('How does Docker containerization work? Compare with virtual machines.')
  }

  // OOP Questions
  if (skills.some(s => s.toLowerCase().includes('oop'))) {
    questions.push('Explain the four pillars of OOP with examples.')
    questions.push('What is the difference between abstraction and encapsulation?')
  }

  // Fill remaining slots with general questions
  const generalQuestions = [
    'Explain your approach to debugging a production issue.',
    'How do you stay updated with latest technologies?',
    'Describe a challenging project you worked on and how you solved it.',
    'What is your experience with version control systems like Git?',
    'How do you ensure code quality and maintainability?',
    'Explain the difference between REST and GraphQL APIs.',
    'What is your experience with testing? Explain unit vs integration tests.',
    'How do you handle conflicts in a team project?'
  ]

  while (questions.length < 10) {
    const randomQ = generalQuestions[Math.floor(Math.random() * generalQuestions.length)]
    if (!questions.includes(randomQ)) {
      questions.push(randomQ)
    }
  }

  return questions.slice(0, 10)
}

export function calculateReadinessScore(company, role, jdText, extractedSkills) {
  let score = 35 // Base score

  // +5 per detected category (max 30)
  const categoryCount = Object.keys(extractedSkills.categories || {}).length
  score += Math.min(categoryCount * 5, 30)

  // +10 if company name provided
  if (company && company.trim().length > 0) {
    score += 10
  }

  // +10 if role provided
  if (role && role.trim().length > 0) {
    score += 10
  }

  // +10 if JD length > 800 chars
  if (jdText && jdText.length > 800) {
    score += 10
  }

  // Cap at 100
  return Math.min(score, 100)
}

export function analyzeJD(company, role, jdText) {
  const extractedSkills = extractSkills(jdText)
  const checklist = generateChecklist(extractedSkills)
  const plan = generate7DayPlan(extractedSkills)
  const questions = generateInterviewQuestions(extractedSkills)
  const baseScore = calculateReadinessScore(company, role, jdText, extractedSkills)
  
  // Generate company intel and round mapping if company is provided
  const companyIntel = getCompanyIntel(company, jdText)
  const roundMapping = companyIntel ? generateRoundMapping(companyIntel, extractedSkills) : null

  return {
    extractedSkills,
    checklist,
    plan,
    questions,
    readinessScore: baseScore, // Keep for backward compatibility
    baseScore, // New standardized field
    finalScore: baseScore, // Initially same as baseScore
    companyIntel,
    roundMapping,
    skillConfidenceMap: {} // Initialize empty
  }
}

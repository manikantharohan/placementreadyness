// Skill categories and keywords
const skillCategories = {
  'Core CS': {
    keywords: ['DSA', 'Data Structures', 'Algorithms', 'OOP', 'Object Oriented Programming', 
               'DBMS', 'Database', 'OS', 'Operating System', 'Networks', 'Computer Networks', 
               'CN', 'System Design', 'Design Patterns'],
    color: 'bg-blue-100 text-blue-800'
  },
  'Languages': {
    keywords: ['Java', 'Python', 'JavaScript', 'TypeScript', 'C', 'C++', 'C#', 'Go', 
               'Golang', 'Ruby', 'PHP', 'Swift', 'Kotlin', 'Rust'],
    color: 'bg-green-100 text-green-800'
  },
  'Web': {
    keywords: ['React', 'Next.js', 'Node.js', 'Express', 'REST', 'GraphQL', 'Vue', 
               'Angular', 'HTML', 'CSS', 'Frontend', 'Backend', 'Full Stack'],
    color: 'bg-purple-100 text-purple-800'
  },
  'Data': {
    keywords: ['SQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Cassandra', 
               'DynamoDB', 'Elasticsearch', 'NoSQL'],
    color: 'bg-yellow-100 text-yellow-800'
  },
  'Cloud/DevOps': {
    keywords: ['AWS', 'Azure', 'GCP', 'Google Cloud', 'Docker', 'Kubernetes', 
               'CI/CD', 'Linux', 'DevOps', 'Jenkins', 'GitLab', 'GitHub Actions'],
    color: 'bg-orange-100 text-orange-800'
  },
  'Testing': {
    keywords: ['Selenium', 'Cypress', 'Playwright', 'JUnit', 'PyTest', 'Jest', 
               'Testing', 'QA', 'Test Automation'],
    color: 'bg-pink-100 text-pink-800'
  }
}

export function extractSkills(jdText) {
  if (!jdText || typeof jdText !== 'string') {
    return {
      categories: {},
      skills: [],
      hasSkills: false,
      // Standardized format
      coreCS: [],
      languages: [],
      web: [],
      data: [],
      cloud: [],
      testing: [],
      other: ['Communication', 'Problem solving', 'Basic coding', 'Projects']
    }
  }

  const text = jdText.toLowerCase()
  const detectedCategories = {}
  const allSkills = []
  
  // Standardized format
  const standardized = {
    coreCS: [],
    languages: [],
    web: [],
    data: [],
    cloud: [],
    testing: [],
    other: []
  }

  // Category mapping
  const categoryMap = {
    'Core CS': { key: 'coreCS', standardized: standardized.coreCS },
    'Languages': { key: 'languages', standardized: standardized.languages },
    'Web': { key: 'web', standardized: standardized.web },
    'Data': { key: 'data', standardized: standardized.data },
    'Cloud/DevOps': { key: 'cloud', standardized: standardized.cloud },
    'Testing': { key: 'testing', standardized: standardized.testing }
  }

  // Check each category
  Object.entries(skillCategories).forEach(([category, { keywords }]) => {
    const foundSkills = []
    
    keywords.forEach(keyword => {
      const regex = new RegExp(`\\b${keyword.toLowerCase()}\\b`, 'i')
      if (regex.test(text)) {
        foundSkills.push(keyword)
      }
    })

    if (foundSkills.length > 0) {
      const uniqueSkills = [...new Set(foundSkills)]
      detectedCategories[category] = {
        skills: uniqueSkills,
        color: skillCategories[category].color
      }
      allSkills.push(...uniqueSkills)
      
      // Add to standardized format
      const mapped = categoryMap[category]
      if (mapped) {
        mapped.standardized.push(...uniqueSkills)
      }
    }
  })

  const hasSkills = Object.keys(detectedCategories).length > 0

  // If no skills detected, populate "other" with defaults
  if (!hasSkills) {
    standardized.other = ['Communication', 'Problem solving', 'Basic coding', 'Projects']
  }

  return {
    categories: detectedCategories,
    skills: [...new Set(allSkills)],
    hasSkills,
    // Include standardized format
    ...standardized
  }
}

export function getDefaultStack() {
  return {
    'General fresher stack': {
      skills: ['Basic Programming', 'Problem Solving', 'Communication'],
      color: 'bg-gray-100 text-gray-800'
    }
  }
}

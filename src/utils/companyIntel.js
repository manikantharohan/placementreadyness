// Known enterprise companies
const ENTERPRISE_COMPANIES = [
  'amazon', 'microsoft', 'google', 'meta', 'facebook', 'apple', 'netflix',
  'infosys', 'tcs', 'wipro', 'cognizant', 'accenture', 'capgemini',
  'oracle', 'ibm', 'sap', 'salesforce', 'adobe', 'intel', 'nvidia',
  'goldman sachs', 'morgan stanley', 'jpmorgan', 'jpm', 'mckinsey',
  'deloitte', 'pwc', 'ey', 'kpmg', 'atlassian', 'uber', 'airbnb',
  'linkedin', 'twitter', 'snapchat', 'spotify', 'paypal', 'visa'
]

// Industry keywords mapping
const INDUSTRY_KEYWORDS = {
  'Financial Services': ['bank', 'finance', 'financial', 'trading', 'investment', 'wealth', 'insurance'],
  'E-commerce': ['ecommerce', 'e-commerce', 'retail', 'shopping', 'marketplace'],
  'Healthcare': ['health', 'medical', 'pharma', 'hospital', 'clinical'],
  'Education': ['education', 'learning', 'university', 'school', 'course'],
  'Manufacturing': ['manufacturing', 'production', 'factory', 'industrial'],
  'Consulting': ['consulting', 'advisory', 'strategy'],
  'Media & Entertainment': ['media', 'entertainment', 'streaming', 'content', 'publishing'],
  'Technology Services': [] // Default
}

export function getCompanyIntel(companyName, jdText = '') {
  if (!companyName || !companyName.trim()) {
    return null
  }

  const companyLower = companyName.toLowerCase().trim()
  const jdLower = (jdText || '').toLowerCase()

  // Determine company size
  let sizeCategory = 'Startup'
  let sizeDescription = '<200 employees'

  if (ENTERPRISE_COMPANIES.some(ec => companyLower.includes(ec))) {
    sizeCategory = 'Enterprise'
    sizeDescription = '2000+ employees'
  } else if (companyLower.includes('inc') || companyLower.includes('corp') || 
             companyLower.includes('corporation') || companyLower.includes('ltd')) {
    // Heuristic: companies with Corp/Inc might be mid-size
    sizeCategory = 'Mid-size'
    sizeDescription = '200-2000 employees'
  }

  // Determine industry
  let industry = 'Technology Services'
  for (const [ind, keywords] of Object.entries(INDUSTRY_KEYWORDS)) {
    if (keywords.some(keyword => jdLower.includes(keyword) || companyLower.includes(keyword))) {
      industry = ind
      break
    }
  }

  // Typical hiring focus based on size
  let hiringFocus = []
  if (sizeCategory === 'Enterprise') {
    hiringFocus = [
      'Structured DSA and core CS fundamentals',
      'System design and scalability concepts',
      'Strong problem-solving and analytical skills',
      'Cultural fit and teamwork',
      'Multiple technical rounds with increasing complexity'
    ]
  } else if (sizeCategory === 'Mid-size') {
    hiringFocus = [
      'Practical problem-solving abilities',
      'Stack depth and hands-on experience',
      'Project experience and real-world applications',
      'Cultural alignment and growth mindset',
      'Balanced technical and cultural assessment'
    ]
  } else {
    hiringFocus = [
      'Practical problem-solving and quick execution',
      'Deep stack knowledge and versatility',
      'Project ownership and end-to-end understanding',
      'Startup mindset and adaptability',
      'Direct technical discussions'
    ]
  }

  return {
    company: companyName,
    industry,
    sizeCategory,
    sizeDescription,
    hiringFocus
  }
}

export function generateRoundMapping(companyIntel, extractedSkills) {
  if (!companyIntel) {
    return null
  }

  const { sizeCategory } = companyIntel
  const hasDSA = extractedSkills?.skills?.some(s => 
    s.toLowerCase().includes('dsa') || 
    s.toLowerCase().includes('data structure') ||
    s.toLowerCase().includes('algorithm')
  )
  const hasWeb = extractedSkills?.categories?.['Web']
  const hasCoreCS = extractedSkills?.categories?.['Core CS']
  const hasSystemDesign = extractedSkills?.skills?.some(s => 
    s.toLowerCase().includes('system design')
  )

  const rounds = []

  if (sizeCategory === 'Enterprise') {
    // Enterprise typically has more structured rounds
    rounds.push({
      round: 1,
      name: 'Online Test / Screening',
      description: 'DSA problems + Aptitude + Basic CS',
      whyMatters: 'Filters candidates based on fundamental problem-solving skills and logical reasoning. Strong performance here is essential to proceed.',
      focus: hasDSA ? 'DSA, Aptitude, Core CS' : 'Aptitude, Basic Programming'
    })

    rounds.push({
      round: 2,
      name: 'Technical Round 1',
      description: 'DSA + Core CS fundamentals',
      whyMatters: 'Deep dive into data structures, algorithms, and computer science fundamentals. Expect questions on time/space complexity.',
      focus: hasDSA ? 'DSA, OOP, DBMS, OS' : 'Core CS Concepts'
    })

    if (hasSystemDesign || hasCoreCS) {
      rounds.push({
        round: 3,
        name: 'Technical Round 2',
        description: 'System Design + Projects',
        whyMatters: 'Assesses your ability to design scalable systems and explain real-world project decisions. Critical for senior roles.',
        focus: 'System Design, Projects, Architecture'
      })
    } else {
      rounds.push({
        round: 3,
        name: 'Technical Round 2',
        description: 'Projects + Stack Deep Dive',
        whyMatters: 'Evaluates your practical experience and depth of knowledge in your tech stack. Be ready to explain design decisions.',
        focus: 'Projects, Tech Stack, Problem Solving'
      })
    }

    rounds.push({
      round: 4,
      name: 'Managerial / HR Round',
      description: 'Culture fit + Behavioral',
      whyMatters: 'Final assessment of cultural fit, communication skills, and alignment with company values. Often includes salary discussion.',
      focus: 'Behavioral, STAR Method, Culture Fit'
    })
  } else if (sizeCategory === 'Mid-size') {
    rounds.push({
      round: 1,
      name: 'Technical Screening',
      description: 'Practical coding + Problem solving',
      whyMatters: 'Quick assessment of coding skills and problem-solving approach. Often includes live coding or take-home assignment.',
      focus: hasDSA ? 'DSA, Coding' : 'Practical Problem Solving'
    })

    rounds.push({
      round: 2,
      name: 'Technical Deep Dive',
      description: 'Stack expertise + Projects',
      whyMatters: 'Evaluates depth of knowledge in your tech stack and real-world project experience. Expect detailed technical discussions.',
      focus: hasWeb ? 'Tech Stack, Projects, Architecture' : 'Core Skills, Projects'
    })

    rounds.push({
      round: 3,
      name: 'Culture Fit / Final',
      description: 'Team fit + Values alignment',
      whyMatters: 'Assesses how well you align with team culture and company values. May include team interaction or founder meeting.',
      focus: 'Behavioral, Team Fit, Growth Mindset'
    })
  } else {
    // Startup
    rounds.push({
      round: 1,
      name: 'Practical Coding Round',
      description: 'Real-world problem solving',
      whyMatters: 'Direct assessment of your ability to solve practical problems quickly. Startups value speed and execution.',
      focus: hasDSA ? 'DSA, Coding' : 'Problem Solving, Coding'
    })

    if (hasWeb || hasCoreCS) {
      rounds.push({
        round: 2,
        name: 'System Discussion',
        description: 'Architecture + Stack depth',
        whyMatters: 'Tests your understanding of system design and ability to work with the tech stack. Expect architecture discussions.',
        focus: hasWeb ? 'System Design, Tech Stack' : 'Architecture, Core Concepts'
      })
    } else {
      rounds.push({
        round: 2,
        name: 'Technical Discussion',
        description: 'Skills + Experience',
        whyMatters: 'Deep dive into your technical skills and past experience. Be ready to discuss challenges and solutions.',
        focus: 'Technical Skills, Experience'
      })
    }

    rounds.push({
      round: 3,
      name: 'Culture Fit',
      description: 'Founder/Team + Values',
      whyMatters: 'Critical for startups - assesses alignment with mission, adaptability, and startup mindset. Often includes founder meeting.',
      focus: 'Values, Adaptability, Startup Mindset'
    })
  }

  return rounds
}

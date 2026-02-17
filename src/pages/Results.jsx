import { useEffect, useState, useCallback } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { 
  CheckCircle2, Calendar, Target, MessageSquare, TrendingUp, ArrowLeft,
  Copy, Download, ArrowRight, Lightbulb, Building2, Users, Briefcase, Info
} from 'lucide-react'
import Card from '../components/Card'
import CircularProgress from '../components/CircularProgress'
import SkillTag from '../components/SkillTag'
import { getAnalysisById, updateAnalysis } from '../utils/storage'
import { createAnalysisEntry, getStandardizedSkillsForDisplay } from '../utils/schema'

function Results() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(true)
  const [skillConfidenceMap, setSkillConfidenceMap] = useState({})
  const [currentScore, setCurrentScore] = useState(0)
  const [copySuccess, setCopySuccess] = useState('')

  // Initialize analysis and skill confidence map
  useEffect(() => {
    const id = searchParams.get('id')
    let loadedAnalysis = null
    
    if (id) {
      loadedAnalysis = getAnalysisById(id)
    } else {
      const history = JSON.parse(localStorage.getItem('placement_readiness_history') || '[]')
      if (history.length > 0) {
        loadedAnalysis = history[0]
      }
    }

    if (loadedAnalysis) {
      // Standardize the loaded analysis
      const standardized = createAnalysisEntry(loadedAnalysis)
      setAnalysis(standardized)
      
      // Get skills from standardized format
      const displaySkills = getStandardizedSkillsForDisplay(standardized.extractedSkills)
      const allSkills = displaySkills.skills || []
      
      // Initialize skillConfidenceMap from saved data or default to 'practice'
      const savedMap = standardized.skillConfidenceMap || {}
      const initialMap = {}
      
      allSkills.forEach(skill => {
        initialMap[skill] = savedMap[skill] || 'practice'
      })
      
      setSkillConfidenceMap(initialMap)
      // Use finalScore (which respects score stability rules)
      setCurrentScore(standardized.finalScore || standardized.baseScore || 0)
    }
    
    setLoading(false)
  }, [searchParams])

  // Calculate live score (finalScore based on baseScore + skillConfidenceMap adjustments)
  const calculateLiveScore = useCallback(() => {
    if (!analysis) return 0
    
    // Use baseScore (never changes after initial analysis)
    const baseScore = analysis.baseScore || analysis.readinessScore || 0
    let adjustment = 0
    
    Object.values(skillConfidenceMap).forEach(confidence => {
      if (confidence === 'know') {
        adjustment += 2
      } else if (confidence === 'practice') {
        adjustment -= 2
      }
    })
    
    const newScore = Math.max(0, Math.min(100, baseScore + adjustment))
    return newScore
  }, [analysis, skillConfidenceMap])

  // Update score when skillConfidenceMap changes
  useEffect(() => {
    if (analysis) {
      const newScore = calculateLiveScore()
      setCurrentScore(newScore)
      
      // Save to localStorage (finalScore and updatedAt)
      const id = searchParams.get('id') || analysis.id
      if (id) {
        updateAnalysis(id, {
          skillConfidenceMap,
          finalScore: newScore,
          updatedReadinessScore: newScore // Keep for backward compatibility
        })
      }
    }
  }, [skillConfidenceMap, analysis, calculateLiveScore, searchParams])

  const handleSkillToggle = (skill) => {
    setSkillConfidenceMap(prev => ({
      ...prev,
      [skill]: prev[skill] === 'know' ? 'practice' : 'know'
    }))
  }

  // Export functions
  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopySuccess(type)
      setTimeout(() => setCopySuccess(''), 2000)
    })
  }

  const export7DayPlan = () => {
    if (!analysis?.plan) return
    
    let text = '7-DAY PREPARATION PLAN\n'
    text += '='.repeat(50) + '\n\n'
    
    Object.entries(analysis.plan).forEach(([day, tasks]) => {
      text += `${day}\n`
      text += '-'.repeat(30) + '\n'
      tasks.forEach((task, idx) => {
        text += `${idx + 1}. ${task}\n`
      })
      text += '\n'
    })
    
    copyToClipboard(text, 'plan')
  }

  const exportChecklist = () => {
    if (!analysis?.checklist) return
    
    let text = 'ROUND-WISE PREPARATION CHECKLIST\n'
    text += '='.repeat(50) + '\n\n'
    
    Object.entries(analysis.checklist).forEach(([round, items]) => {
      text += `${round}\n`
      text += '-'.repeat(30) + '\n'
      items.forEach((item, idx) => {
        text += `□ ${item}\n`
      })
      text += '\n'
    })
    
    copyToClipboard(text, 'checklist')
  }

  const exportQuestions = () => {
    if (!analysis?.questions) return
    
    let text = '10 LIKELY INTERVIEW QUESTIONS\n'
    text += '='.repeat(50) + '\n\n'
    
    analysis.questions.forEach((question, idx) => {
      text += `${idx + 1}. ${question}\n\n`
    })
    
    copyToClipboard(text, 'questions')
  }

  const downloadAsTXT = () => {
    if (!analysis) return
    
    let content = 'PLACEMENT READINESS ANALYSIS\n'
    content += '='.repeat(50) + '\n\n'
    
    if (analysis.company) {
      content += `Company: ${analysis.company}\n`
    }
    if (analysis.role) {
      content += `Role: ${analysis.role}\n`
    }
    content += `Readiness Score: ${currentScore}/100\n`
    content += `Base Score: ${baseScore || analysis.readinessScore || 0}/100\n`
    content += `Analyzed on: ${analysis.createdAt ? new Date(analysis.createdAt).toLocaleDateString() : 'N/A'}\n\n`
    
    // Company Intel
    if (analysis.companyIntel) {
      content += 'COMPANY INTEL\n'
      content += '-'.repeat(30) + '\n'
      content += `Company: ${analysis.companyIntel.company}\n`
      content += `Industry: ${analysis.companyIntel.industry}\n`
      content += `Size: ${analysis.companyIntel.sizeCategory} (${analysis.companyIntel.sizeDescription})\n\n`
      content += 'Typical Hiring Focus:\n'
      analysis.companyIntel.hiringFocus.forEach((focus, idx) => {
        content += `  ${idx + 1}. ${focus}\n`
      })
      content += '\n'
    }
    
    // Round Mapping
    if (analysis.roundMapping && analysis.roundMapping.length > 0) {
      content += 'EXPECTED INTERVIEW ROUNDS\n'
      content += '-'.repeat(30) + '\n\n'
      analysis.roundMapping.forEach((round) => {
        const roundTitle = round.roundTitle || round.name || `Round ${round.round || ''}`
        content += `${roundTitle}\n`
        if (round.description) content += `Description: ${round.description}\n`
        if (round.focusAreas && round.focusAreas.length > 0) {
          content += `Focus: ${Array.isArray(round.focusAreas) ? round.focusAreas.join(', ') : round.focus}\n`
        }
        content += `Why this round matters: ${round.whyItMatters || round.whyMatters || ''}\n\n`
      })
      content += '\n'
    }
    
    // Skills
    content += 'KEY SKILLS EXTRACTED\n'
    content += '-'.repeat(30) + '\n'
    if (extractedSkillsDisplay.hasSkills) {
      Object.entries(extractedSkillsDisplay.categories).forEach(([category, { skills }]) => {
        content += `\n${category}:\n`
        skills.forEach(skill => {
          const confidence = skillConfidenceMap[skill] || 'practice'
          content += `  • ${skill} [${confidence === 'know' ? 'I know' : 'Need practice'}]\n`
        })
      })
    }
    content += '\n\n'
    
    // Checklist
    content += 'ROUND-WISE PREPARATION CHECKLIST\n'
    content += '-'.repeat(30) + '\n\n'
    Object.entries(checklistDisplay).forEach(([round, items]) => {
      content += `${round}\n`
      if (Array.isArray(items)) {
        items.forEach(item => {
          content += `  □ ${item}\n`
        })
      }
      content += '\n'
    })
    
    // 7-Day Plan
    content += '7-DAY PREPARATION PLAN\n'
    content += '-'.repeat(30) + '\n\n'
    Object.entries(planDisplay).forEach(([day, tasks]) => {
      content += `${day}\n`
      if (Array.isArray(tasks)) {
        tasks.forEach((task, idx) => {
          content += `  ${idx + 1}. ${task}\n`
        })
      }
      content += '\n'
    })
    
    // Questions
    content += '10 LIKELY INTERVIEW QUESTIONS\n'
    content += '-'.repeat(30) + '\n\n'
    analysis.questions.forEach((question, idx) => {
      content += `${idx + 1}. ${question}\n\n`
    })
    
    // Download
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `placement-analysis-${analysis.company || 'jd'}-${Date.now()}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  // Get top 3 weak skills
  const getWeakSkills = () => {
    const displaySkills = getStandardizedSkillsForDisplay(analysis?.extractedSkills || {})
    if (!displaySkills.skills || displaySkills.skills.length === 0) return []
    
    return displaySkills.skills
      .filter(skill => (skillConfidenceMap[skill] || 'practice') === 'practice')
      .slice(0, 3)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  if (!analysis) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 mb-4">No analysis found. Please analyze a job description first.</p>
        <button
          onClick={() => navigate('/dashboard/analyze')}
          className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary-dark"
        >
          Go to Analyze
        </button>
      </div>
    )
  }

  // Get display format for skills
  const extractedSkillsDisplay = getStandardizedSkillsForDisplay(analysis.extractedSkills)
  
  // Convert checklist and plan from standardized format if needed
  const checklistDisplay = Array.isArray(analysis.checklist) 
    ? Object.fromEntries(analysis.checklist.map(item => [item.roundTitle, item.items]))
    : analysis.checklist || {}
    
  const planDisplay = Array.isArray(analysis.plan7Days)
    ? Object.fromEntries(analysis.plan7Days.map(item => [item.day, item.tasks]))
    : analysis.plan || {}
  
  const { questions, company, role, createdAt, companyIntel, roundMapping, baseScore } = analysis
  const weakSkills = getWeakSkills()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/dashboard/analyze')}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex-1">
          <h2 className="text-3xl font-bold text-gray-900">Analysis Results</h2>
          {company && (
            <p className="text-gray-600 mt-1">
              {company} {role && `• ${role}`}
            </p>
          )}
          {createdAt && (
            <p className="text-xs text-gray-500 mt-1">
              Analyzed on {new Date(createdAt).toLocaleDateString()}
            </p>
          )}
        </div>
      </div>

      {/* Company Intel Block */}
      {companyIntel && (
        <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
          <div className="flex items-start gap-4 mb-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Building2 className="w-6 h-6 text-primary" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{companyIntel.company}</h3>
              <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4" />
                  <span>{companyIntel.industry}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  <span className="font-medium">{companyIntel.sizeCategory}</span>
                  <span className="text-gray-500">({companyIntel.sizeDescription})</span>
                </div>
              </div>
              
              <div className="mb-3">
                <h4 className="font-semibold text-gray-900 mb-2">Typical Hiring Focus</h4>
                <ul className="space-y-1.5">
                  {companyIntel.hiringFocus.map((focus, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="text-primary mt-1">•</span>
                      <span>{focus}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="flex items-center gap-2 text-xs text-gray-500 bg-white/50 px-3 py-1.5 rounded-lg">
                <Info className="w-3 h-3" />
                <span>Demo Mode: Company intel generated heuristically.</span>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Readiness Score */}
      <Card>
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex-shrink-0">
            <CircularProgress value={currentScore} max={100} size={180} />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-semibold mb-4 text-gray-900">Overall Readiness</h3>
            <p className="text-gray-600 mb-4">
              Your readiness score updates in real-time based on your skill self-assessment below. 
              Mark skills you know to see your score improve.
            </p>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500">Base Score:</span>
                <span className="ml-2 font-semibold text-gray-900">
                  {baseScore || analysis.readinessScore || 0}/100
                </span>
              </div>
              <div>
                <span className="text-gray-500">Current Score:</span>
                <span className="ml-2 font-semibold text-primary">
                  {currentScore}/100
                </span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Key Skills Extracted */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" />
            Key Skills Extracted
          </h3>
          <p className="text-sm text-gray-500">
            Click buttons to mark your confidence level
          </p>
        </div>
        {extractedSkillsDisplay.hasSkills ? (
          <div className="space-y-4">
            {Object.entries(extractedSkillsDisplay.categories).map(([category, { skills, color }]) => (
              <div key={category}>
                <h4 className="font-semibold text-gray-700 mb-3">{category}</h4>
                <div className="flex flex-wrap gap-3">
                  {skills.map((skill, idx) => (
                    <SkillTag
                      key={idx}
                      skill={skill}
                      confidence={skillConfidenceMap[skill] || 'practice'}
                      onToggle={handleSkillToggle}
                      color={color}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div>
            <p className="text-gray-600 mb-3">No specific skills detected. Showing general fresher stack:</p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
                Basic Programming
              </span>
              <span className="px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
                Problem Solving
              </span>
              <span className="px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
                Communication
              </span>
            </div>
          </div>
        )}
      </Card>

      {/* Export Tools */}
      <Card className="bg-gray-50">
        <h3 className="text-lg font-semibold mb-4 text-gray-900">Export Options</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            onClick={export7DayPlan}
            className="flex items-center justify-center gap-2 bg-white border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
          >
            <Copy className="w-4 h-4" />
            {copySuccess === 'plan' ? 'Copied!' : 'Copy 7-day plan'}
          </button>
          <button
            onClick={exportChecklist}
            className="flex items-center justify-center gap-2 bg-white border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
          >
            <Copy className="w-4 h-4" />
            {copySuccess === 'checklist' ? 'Copied!' : 'Copy checklist'}
          </button>
          <button
            onClick={exportQuestions}
            className="flex items-center justify-center gap-2 bg-white border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
          >
            <Copy className="w-4 h-4" />
            {copySuccess === 'questions' ? 'Copied!' : 'Copy questions'}
          </button>
          <button
            onClick={downloadAsTXT}
            className="flex items-center justify-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark transition-colors text-sm font-medium"
          >
            <Download className="w-4 h-4" />
            Download as TXT
          </button>
        </div>
      </Card>

      {/* Round Mapping Timeline */}
      {roundMapping && roundMapping.length > 0 && (
        <Card>
          <h3 className="text-xl font-semibold mb-6 text-gray-900 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-primary" />
            Expected Interview Rounds
          </h3>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200"></div>
            
            <div className="space-y-6">
              {roundMapping.map((round, idx) => (
                <div key={idx} className="relative flex gap-6">
                  {/* Timeline dot */}
                  <div className="flex-shrink-0 relative z-10">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                      {round.round}
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 pb-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-1">{round.name}</h4>
                    <p className="text-sm text-gray-600 mb-2">{round.description}</p>
                    <div className="mb-3">
                      <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">
                        Focus: {round.focus}
                      </span>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3 border-l-4 border-primary">
                      <p className="text-sm text-gray-700">
                        <span className="font-semibold">Why this round matters:</span> {round.whyMatters}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      )}

      {/* Round-wise Checklist */}
      <Card>
        <h3 className="text-xl font-semibold mb-4 text-gray-900 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-primary" />
          Round-wise Preparation Checklist
        </h3>
        <div className="space-y-6">
          {Object.entries(checklistDisplay).map(([round, items]) => (
            <div key={round}>
              <h4 className="font-semibold text-gray-900 mb-3">{round}</h4>
              <ul className="space-y-2">
                {items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-5 h-5 border-2 border-gray-300 rounded mt-0.5"></div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Card>

      {/* 7-Day Plan */}
      <Card data-plan-section>
        <h3 className="text-xl font-semibold mb-4 text-gray-900 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-primary" />
          7-Day Preparation Plan
        </h3>
        <div className="space-y-4">
          {Object.entries(planDisplay).map(([day, tasks]) => (
            <div key={day} className="border-l-4 border-primary pl-4">
              <h4 className="font-semibold text-gray-900 mb-2">{day}</h4>
              <ul className="space-y-1.5">
                {tasks.map((task, idx) => (
                  <li key={idx} className="text-gray-700 text-sm flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>{task}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Card>

      {/* Interview Questions */}
      <Card>
        <h3 className="text-xl font-semibold mb-4 text-gray-900 flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-primary" />
          10 Likely Interview Questions
        </h3>
        <div className="space-y-3">
          {questions.map((question, idx) => (
            <div key={idx} className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  {idx + 1}
                </span>
                <p className="text-gray-700">{question}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Action Next Box */}
      {weakSkills.length > 0 && (
        <Card className="bg-gradient-to-r from-orange-50 to-amber-50 border-orange-200">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Lightbulb className="w-6 h-6 text-orange-600" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Action Next</h3>
              <p className="text-gray-700 mb-3">
                Focus on these skills that need practice:
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {weakSkills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              <button
                onClick={() => {
                  // Scroll to 7-day plan
                  document.querySelector('[data-plan-section]')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark transition-colors text-sm font-medium"
              >
                Start Day 1 plan now
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}

export default Results

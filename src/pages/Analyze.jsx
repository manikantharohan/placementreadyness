import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { FileText, Building2, Briefcase, Sparkles, AlertCircle } from 'lucide-react'
import Card from '../components/Card'
import { analyzeJD } from '../utils/analysisEngine'
import { saveAnalysis } from '../utils/storage'

function Analyze() {
  const navigate = useNavigate()
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')
  const [jdText, setJdText] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [jdWarning, setJdWarning] = useState('')

  // Validate JD length
  useEffect(() => {
    if (jdText.length > 0 && jdText.length < 200) {
      setJdWarning('This JD is too short to analyze deeply. Paste full JD for better output.')
    } else {
      setJdWarning('')
    }
  }, [jdText])

  const handleAnalyze = () => {
    if (!jdText.trim()) {
      alert('Please enter job description text')
      return
    }

    setIsAnalyzing(true)

    // Simulate slight delay for better UX
    setTimeout(() => {
      const analysis = analyzeJD(company, role, jdText)
      
      const savedEntry = saveAnalysis({
        company,
        role,
        jdText,
        ...analysis
      })

      // Navigate to results with the analysis ID
      navigate(`/dashboard/results?id=${savedEntry.id}`)
    }, 500)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Analyze Job Description</h2>
        <p className="text-gray-600">
          Paste a job description to get personalized preparation insights, checklist, and interview questions.
        </p>
      </div>

      <Card>
        <div className="space-y-6">
          {/* Company Name */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <Building2 className="w-4 h-4" />
              Company Name (Optional)
            </label>
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g., Google, Microsoft"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          {/* Role */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <Briefcase className="w-4 h-4" />
              Role (Optional)
            </label>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="e.g., Software Engineer, Frontend Developer"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          {/* Job Description */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <FileText className="w-4 h-4" />
              Job Description *
            </label>
            <textarea
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
              placeholder="Paste the complete job description here..."
              rows={12}
              required
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-y ${
                jdWarning ? 'border-orange-300 bg-orange-50' : 'border-gray-300'
              }`}
            />
            <div className="flex items-start justify-between mt-1">
              <p className="text-xs text-gray-500">
                {jdText.length} characters
              </p>
              {jdWarning && (
                <div className="flex items-start gap-2 text-xs text-orange-700 bg-orange-50 px-3 py-2 rounded-lg max-w-md">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>{jdWarning}</span>
                </div>
              )}
            </div>
          </div>

          {/* Analyze Button */}
          <button
            onClick={handleAnalyze}
            disabled={isAnalyzing || !jdText.trim()}
            className="w-full flex items-center justify-center gap-2 bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary-dark transition-colors duration-200 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isAnalyzing ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Analyze Job Description
              </>
            )}
          </button>
        </div>
      </Card>

      {/* Info Card */}
      <Card className="bg-blue-50 border-blue-200">
        <div className="flex gap-3">
          <div className="flex-shrink-0">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-blue-600" />
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-blue-900 mb-1">How it works</h3>
            <p className="text-sm text-blue-800">
              Our AI analyzes the job description to extract key skills, generate a personalized 
              preparation checklist, create a 7-day study plan, and prepare likely interview questions 
              based on the requirements.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default Analyze

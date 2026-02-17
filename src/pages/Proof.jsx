import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2, XCircle, Copy, ExternalLink, Rocket, AlertCircle } from 'lucide-react'
import Card from '../components/Card'
import { 
  getSubmission, 
  saveSubmission, 
  validateUrl,
  hasAllSubmissionLinks
} from '../utils/submission'
import { 
  getSteps, 
  getAllStepsCompleted,
  getCompletedStepsCount,
  getTotalSteps
} from '../utils/steps'
import { getAllTestsPassed } from '../utils/testChecklist'

function Proof() {
  const navigate = useNavigate()
  const [submission, setSubmission] = useState({
    lovableProjectLink: '',
    githubRepoLink: '',
    deployedUrl: ''
  })
  const [errors, setErrors] = useState({})
  const [steps, setSteps] = useState([])
  const [copySuccess, setCopySuccess] = useState(false)
  const [canShip, setCanShip] = useState(false)

  useEffect(() => {
    // Load submission data
    const saved = getSubmission()
    setSubmission({
      lovableProjectLink: saved.lovableProjectLink || '',
      githubRepoLink: saved.githubRepoLink || '',
      deployedUrl: saved.deployedUrl || ''
    })

    // Load steps
    const loadedSteps = getSteps()
    setSteps(loadedSteps)

    // Check if can ship
    checkShipStatus()
  }, [])

  const checkShipStatus = () => {
    const allStepsCompleted = getAllStepsCompleted()
    const allTestsPassed = getAllTestsPassed()
    const allLinksProvided = hasAllSubmissionLinks()
    
    setCanShip(allStepsCompleted && allTestsPassed && allLinksProvided)
  }

  const handleInputChange = (field, value) => {
    setSubmission(prev => ({ ...prev, [field]: value }))
    
    // Validate on change
    const validation = validateUrl(value)
    if (validation.valid || value.trim() === '') {
      setErrors(prev => ({ ...prev, [field]: null }))
    } else {
      setErrors(prev => ({ ...prev, [field]: validation.error }))
    }
  }

  const handleBlur = (field, value) => {
    if (value.trim()) {
      const validation = validateUrl(value)
      if (!validation.valid) {
        setErrors(prev => ({ ...prev, [field]: validation.error }))
      }
    }
  }

  const handleSave = () => {
    // Validate all fields
    const newErrors = {}
    let hasErrors = false

    Object.entries(submission).forEach(([field, value]) => {
      if (!value.trim()) {
        newErrors[field] = 'This field is required'
        hasErrors = true
      } else {
        const validation = validateUrl(value)
        if (!validation.valid) {
          newErrors[field] = validation.error
          hasErrors = true
        }
      }
    })

    if (hasErrors) {
      setErrors(newErrors)
      return
    }

    // Save submission
    if (saveSubmission(submission)) {
      checkShipStatus()
      alert('Submission saved successfully!')
    } else {
      alert('Error saving submission. Please try again.')
    }
  }

  const handleCopySubmission = () => {
    const submissionData = getSubmission()
    
    const formatted = `------------------------------------------
Placement Readiness Platform — Final Submission

Lovable Project: ${submissionData.lovableProjectLink || 'Not provided'}
GitHub Repository: ${submissionData.githubRepoLink || 'Not provided'}
Live Deployment: ${submissionData.deployedUrl || 'Not provided'}

Core Capabilities:
- JD skill extraction (deterministic)
- Round mapping engine
- 7-day prep plan
- Interactive readiness scoring
- History persistence
------------------------------------------`

    navigator.clipboard.writeText(formatted).then(() => {
      setCopySuccess(true)
      setTimeout(() => setCopySuccess(false), 2000)
    })
  }

  const completedSteps = getCompletedStepsCount()
  const totalSteps = getTotalSteps()
  const allStepsCompleted = getAllStepsCompleted()
  const allTestsPassed = getAllTestsPassed()
  const allLinksProvided = hasAllSubmissionLinks()

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Proof & Submission</h2>
        <p className="text-gray-600">
          Complete all steps, pass all tests, and provide proof links to mark project as shipped.
        </p>
      </div>

      {/* Status Overview */}
      <Card className={canShip ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'}>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Project Status</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                {canShip ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span className="font-semibold text-green-700">Shipped</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-5 h-5 text-orange-600" />
                    <span className="font-semibold text-orange-700">In Progress</span>
                  </>
                )}
              </div>
              <div className="text-sm text-gray-600 space-y-1">
                <div>Steps: {completedSteps}/{totalSteps} completed</div>
                <div>Tests: {allTestsPassed ? '10/10 passed' : 'Incomplete'}</div>
                <div>Links: {allLinksProvided ? '3/3 provided' : 'Incomplete'}</div>
              </div>
            </div>
          </div>
          {canShip && (
            <div className="text-right">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <Rocket className="w-8 h-8 text-green-600" />
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Completion Message */}
      {canShip && (
        <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
          <div className="text-center py-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              You built a real product.
            </h3>
            <p className="text-lg text-gray-700 mb-2">
              Not a tutorial. Not a clone.
            </p>
            <p className="text-lg text-gray-700 mb-4">
              A structured tool that solves a real problem.
            </p>
            <p className="text-xl font-semibold text-primary">
              This is your proof of work.
            </p>
          </div>
        </Card>
      )}

      {/* Step Completion Overview */}
      <Card>
        <h3 className="text-xl font-semibold mb-4 text-gray-900">Step Completion Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {steps.map((step, index) => (
            <div
              key={step.id}
              className={`p-3 rounded-lg border-2 flex items-center gap-3 ${
                step.completed
                  ? 'bg-green-50 border-green-200'
                  : 'bg-white border-gray-200'
              }`}
            >
              {step.completed ? (
                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
              ) : (
                <XCircle className="w-5 h-5 text-gray-400 flex-shrink-0" />
              )}
              <div className="flex-1">
                <span className={`font-medium ${
                  step.completed ? 'text-green-800' : 'text-gray-600'
                }`}>
                  Step {index + 1}: {step.name}
                </span>
                <span className={`ml-2 text-sm ${
                  step.completed ? 'text-green-600' : 'text-gray-500'
                }`}>
                  {step.completed ? 'Completed' : 'Pending'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Artifact Inputs */}
      <Card>
        <h3 className="text-xl font-semibold mb-4 text-gray-900">
          Artifact Inputs (Required for Ship Status)
        </h3>
        <div className="space-y-4">
          {/* Lovable Project Link */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Lovable Project Link *
            </label>
            <input
              type="url"
              value={submission.lovableProjectLink}
              onChange={(e) => handleInputChange('lovableProjectLink', e.target.value)}
              onBlur={(e) => handleBlur('lovableProjectLink', e.target.value)}
              placeholder="https://lovable.dev/project/..."
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent ${
                errors.lovableProjectLink ? 'border-red-300 bg-red-50' : 'border-gray-300'
              }`}
            />
            {errors.lovableProjectLink && (
              <p className="text-sm text-red-600 mt-1">{errors.lovableProjectLink}</p>
            )}
          </div>

          {/* GitHub Repository Link */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              GitHub Repository Link *
            </label>
            <input
              type="url"
              value={submission.githubRepoLink}
              onChange={(e) => handleInputChange('githubRepoLink', e.target.value)}
              onBlur={(e) => handleBlur('githubRepoLink', e.target.value)}
              placeholder="https://github.com/username/repo"
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent ${
                errors.githubRepoLink ? 'border-red-300 bg-red-50' : 'border-gray-300'
              }`}
            />
            {errors.githubRepoLink && (
              <p className="text-sm text-red-600 mt-1">{errors.githubRepoLink}</p>
            )}
          </div>

          {/* Deployed URL */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Deployed URL *
            </label>
            <input
              type="url"
              value={submission.deployedUrl}
              onChange={(e) => handleInputChange('deployedUrl', e.target.value)}
              onBlur={(e) => handleBlur('deployedUrl', e.target.value)}
              placeholder="https://your-app.vercel.app"
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent ${
                errors.deployedUrl ? 'border-red-300 bg-red-50' : 'border-gray-300'
              }`}
            />
            {errors.deployedUrl && (
              <p className="text-sm text-red-600 mt-1">{errors.deployedUrl}</p>
            )}
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={handleSave}
              className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors font-semibold"
            >
              Save Links
            </button>
            <button
              onClick={handleCopySubmission}
              className="flex items-center gap-2 px-6 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              <Copy className="w-4 h-4" />
              {copySuccess ? 'Copied!' : 'Copy Final Submission'}
            </button>
          </div>
        </div>
      </Card>

      {/* Navigation */}
      <div className="flex items-center justify-between pt-4">
        <button
          onClick={() => navigate('/prp/07-test')}
          className="text-gray-600 hover:text-gray-900 transition-colors"
        >
          ← Back to Test Checklist
        </button>
        {canShip && (
          <button
            onClick={() => navigate('/prp/08-ship')}
            className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors font-semibold"
          >
            View Ship Page
            <ExternalLink className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  )
}

export default Proof

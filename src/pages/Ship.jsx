import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Lock, CheckCircle2, Rocket, AlertCircle } from 'lucide-react'
import Card from '../components/Card'
import { getAllTestsPassed, getTestsPassed, getTotalTests } from '../utils/testChecklist'
import { getAllStepsCompleted, getCompletedStepsCount, getTotalSteps } from '../utils/steps'
import { hasAllSubmissionLinks } from '../utils/submission'

function Ship() {
  const navigate = useNavigate()
  const [isLocked, setIsLocked] = useState(true)
  const [testsPassed, setTestsPassed] = useState(0)
  const [totalTests, setTotalTests] = useState(0)
  const [stepsCompleted, setStepsCompleted] = useState(0)
  const [totalSteps, setTotalSteps] = useState(0)
  const [allLinksProvided, setAllLinksProvided] = useState(false)

  useEffect(() => {
    const allTestsPassed = getAllTestsPassed()
    const allStepsCompleted = getAllStepsCompleted()
    const allLinksProvided = hasAllSubmissionLinks()
    
    const passed = getTestsPassed()
    const total = getTotalTests()
    const steps = getCompletedStepsCount()
    const totalStepsCount = getTotalSteps()
    
    // Lock if ANY condition is not met
    setIsLocked(!(allTestsPassed && allStepsCompleted && allLinksProvided))
    setTestsPassed(passed)
    setTotalTests(total)
    setStepsCompleted(steps)
    setTotalSteps(totalStepsCount)
    setAllLinksProvided(allLinksProvided)
  }, [])

  if (isLocked) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Ship</h2>
          <p className="text-gray-600">
            Complete all tests to unlock shipping.
          </p>
        </div>

        {/* Locked Card */}
        <Card className="bg-red-50 border-red-200">
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Lock className="w-10 h-10 text-red-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Shipping Locked</h3>
            <p className="text-gray-700 mb-2">
              You must complete all tests before shipping.
            </p>
            <div className="text-sm text-gray-600 mb-6 space-y-1">
              <div>Tests Passed: {testsPassed} / {totalTests}</div>
              <div>Steps Completed: {stepsCompleted} / {totalSteps}</div>
              <div>Proof Links: {allLinksProvided ? '3/3' : 'Incomplete'}</div>
            </div>
            <button
              onClick={() => navigate('/prp/07-test')}
              className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary-dark transition-colors font-semibold"
            >
              Go to Test Checklist
            </button>
          </div>
        </Card>

        {/* Requirements */}
        <Card>
          <h3 className="text-lg font-semibold mb-4 text-gray-900 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-orange-600" />
            Requirements to Unlock
          </h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Complete all {totalSteps} steps</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Pass all {totalTests} test items in the checklist</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Provide all 3 proof links (Lovable, GitHub, Deployed URL)</span>
            </li>
          </ul>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Ship</h2>
        <p className="text-gray-600">
          All tests passed! Ready to ship.
        </p>
      </div>

      {/* Success Card */}
      <Card className="bg-green-50 border-green-200">
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Ship!</h3>
          <p className="text-gray-700 mb-6">
            All {totalTests} tests have passed. Your Placement Readiness Platform is ready for deployment.
          </p>
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="px-6 py-3 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              Back to Dashboard
            </button>
            <button
              onClick={() => navigate('/prp/07-test')}
              className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors font-semibold flex items-center gap-2"
            >
              <Rocket className="w-5 h-5" />
              Review Tests
            </button>
          </div>
        </div>
      </Card>

      {/* Shipping Checklist */}
      <Card>
        <h3 className="text-lg font-semibold mb-4 text-gray-900">Pre-Ship Checklist</h3>
        <ul className="space-y-3">
          <li className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-medium text-gray-900">All tests passed</span>
              <p className="text-sm text-gray-600">Functional tests verified</p>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <div className="w-5 h-5 border-2 border-gray-300 rounded flex-shrink-0 mt-0.5"></div>
            <div>
              <span className="font-medium text-gray-900">Build production bundle</span>
              <p className="text-sm text-gray-600">Run `npm run build`</p>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <div className="w-5 h-5 border-2 border-gray-300 rounded flex-shrink-0 mt-0.5"></div>
            <div>
              <span className="font-medium text-gray-900">Test production build</span>
              <p className="text-sm text-gray-600">Run `npm run preview`</p>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <div className="w-5 h-5 border-2 border-gray-300 rounded flex-shrink-0 mt-0.5"></div>
            <div>
              <span className="font-medium text-gray-900">Deploy to hosting</span>
              <p className="text-sm text-gray-600">Vercel, Netlify, or your preferred platform</p>
            </div>
          </li>
        </ul>
      </Card>
    </div>
  )
}

export default Ship

import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2, AlertCircle, RotateCcw, ArrowRight, Lock } from 'lucide-react'
import Card from '../components/Card'
import { 
  getTestChecklist, 
  toggleTestItem, 
  resetTestChecklist,
  getTestsPassed,
  getAllTestsPassed,
  getTotalTests
} from '../utils/testChecklist'

function TestChecklist() {
  const navigate = useNavigate()
  const [checklist, setChecklist] = useState([])
  const [testsPassed, setTestsPassed] = useState(0)
  const [allPassed, setAllPassed] = useState(false)

  useEffect(() => {
    const loaded = getTestChecklist()
    setChecklist(loaded)
    const passed = getTestsPassed()
    setTestsPassed(passed)
    setAllPassed(getAllTestsPassed())
  }, [])

  const handleToggle = (id) => {
    const updated = toggleTestItem(id)
    setChecklist(updated)
    const passed = getTestsPassed()
    setTestsPassed(passed)
    setAllPassed(getAllTestsPassed())
  }

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset the test checklist? All progress will be lost.')) {
      const reset = resetTestChecklist()
      setChecklist(reset)
      setTestsPassed(0)
      setAllPassed(false)
    }
  }

  const totalTests = getTotalTests()

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Test Checklist</h2>
        <p className="text-gray-600">
          Verify all features work correctly before shipping. All tests must pass to unlock shipping.
        </p>
      </div>

      {/* Summary Card */}
      <Card className={allPassed ? 'bg-green-50 border-green-200' : 'bg-orange-50 border-orange-200'}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
              allPassed ? 'bg-green-100' : 'bg-orange-100'
            }`}>
              {allPassed ? (
                <CheckCircle2 className="w-8 h-8 text-green-600" />
              ) : (
                <AlertCircle className="w-8 h-8 text-orange-600" />
              )}
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900">
                Tests Passed: {testsPassed} / {totalTests}
              </h3>
              {!allPassed && (
                <p className="text-orange-700 font-medium mt-1">
                  Fix issues before shipping.
                </p>
              )}
              {allPassed && (
                <p className="text-green-700 font-medium mt-1">
                  All tests passed! Ready to ship.
                </p>
              )}
            </div>
          </div>
          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
          >
            <RotateCcw className="w-4 h-4" />
            Reset Checklist
          </button>
        </div>
      </Card>

      {/* Test Items */}
      <Card>
        <h3 className="text-xl font-semibold mb-6 text-gray-900">Test Items</h3>
        <div className="space-y-4">
          {checklist.map((item, index) => (
            <div
              key={item.id}
              className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                item.checked
                  ? 'bg-green-50 border-green-200'
                  : 'bg-white border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                  <input
                    type="checkbox"
                    id={item.id}
                    checked={item.checked}
                    onChange={() => handleToggle(item.id)}
                    className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer"
                  />
                </div>
                <div className="flex-1">
                  <label
                    htmlFor={item.id}
                    className={`text-lg font-medium cursor-pointer ${
                      item.checked ? 'text-green-800 line-through' : 'text-gray-900'
                    }`}
                  >
                    {index + 1}. {item.label}
                  </label>
                  {item.hint && (
                    <p className="text-sm text-gray-600 mt-2 ml-0">
                      💡 {item.hint}
                    </p>
                  )}
                </div>
                {item.checked && (
                  <div className="flex-shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/dashboard')}
          className="text-gray-600 hover:text-gray-900 transition-colors"
        >
          ← Back to Dashboard
        </button>
        <button
          onClick={() => navigate('/prp/08-ship')}
          disabled={!allPassed}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
            allPassed
              ? 'bg-primary text-white hover:bg-primary-dark'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {allPassed ? (
            <>
              Proceed to Ship
              <ArrowRight className="w-5 h-5" />
            </>
          ) : (
            <>
              <Lock className="w-5 h-5" />
              Locked - Complete Tests
            </>
          )}
        </button>
      </div>
    </div>
  )
}

export default TestChecklist

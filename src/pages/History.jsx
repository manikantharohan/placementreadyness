import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Clock, Building2, Briefcase, Trash2, ExternalLink, TrendingUp, AlertCircle } from 'lucide-react'
import Card from '../components/Card'
import { getHistory, deleteAnalysis } from '../utils/storage'

function History() {
  const navigate = useNavigate()
  const [history, setHistory] = useState([])
  const [corruptedWarning, setCorruptedWarning] = useState(false)

  useEffect(() => {
    try {
      const savedHistory = getHistory()
      setHistory(savedHistory)
      
      // Check if there were corrupted entries (by comparing with raw localStorage)
      try {
        const raw = localStorage.getItem('placement_readiness_history')
        if (raw) {
          const parsed = JSON.parse(raw)
          if (Array.isArray(parsed) && parsed.length > savedHistory.length) {
            setCorruptedWarning(true)
          }
        }
      } catch (e) {
        // Ignore
      }
    } catch (error) {
      console.error('Error loading history:', error)
      setHistory([])
    }
  }, [])

  const handleView = (id) => {
    navigate(`/dashboard/results?id=${id}`)
  }

  const handleDelete = (id, e) => {
    e.stopPropagation()
    if (window.confirm('Are you sure you want to delete this analysis?')) {
      deleteAnalysis(id)
      setHistory(getHistory())
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (history.length === 0) {
    return (
      <div className="space-y-6">
        <h2 className="text-3xl font-bold text-gray-900">Analysis History</h2>
        <Card>
          <div className="text-center py-12">
            <Clock className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 mb-4">No analysis history yet.</p>
            <button
              onClick={() => navigate('/dashboard/analyze')}
              className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary-dark transition-colors"
            >
              Analyze Your First JD
            </button>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-gray-900">Analysis History</h2>
        <button
          onClick={() => navigate('/dashboard/analyze')}
          className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark transition-colors text-sm font-medium"
        >
          New Analysis
        </button>
      </div>

      {corruptedWarning && (
        <Card className="bg-orange-50 border-orange-200">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-orange-800 font-medium">
                One saved entry couldn't be loaded. Create a new analysis.
              </p>
            </div>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-4">
        {history.map((entry) => (
          <Card
            key={entry.id}
            className="hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => handleView(entry.id)}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  {entry.company && (
                    <div className="flex items-center gap-2 text-gray-700">
                      <Building2 className="w-4 h-4" />
                      <span className="font-semibold">{entry.company}</span>
                    </div>
                  )}
                  {entry.role && (
                    <div className="flex items-center gap-2 text-gray-600">
                      <Briefcase className="w-4 h-4" />
                      <span>{entry.role}</span>
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{formatDate(entry.createdAt)}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-4 h-4" />
                    <span className="font-semibold text-primary">{entry.finalScore || entry.readinessScore || 0}/100</span>
                  </div>
                </div>
                {entry.jdText && (
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {entry.jdText.substring(0, 150)}...
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2 ml-4">
                <button
                  onClick={(e) => handleDelete(entry.id, e)}
                  className="p-2 hover:bg-red-50 rounded-lg text-red-600 transition-colors"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleView(entry.id)
                  }}
                  className="p-2 hover:bg-primary/10 rounded-lg text-primary transition-colors"
                  title="View Details"
                >
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default History

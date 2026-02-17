import Card from '../components/Card'
import CircularProgress from '../components/CircularProgress'
import SkillRadarChart from '../components/RadarChart'
import { ArrowRight, Calendar, Clock } from 'lucide-react'

function Dashboard() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const activeDays = [0, 1, 2, 4, 5] // Mon, Tue, Wed, Fri, Sat

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-900">Dashboard</h2>
      
      {/* Grid Layout: 2 columns on desktop, 1 on mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Overall Readiness */}
        <Card>
          <h3 className="text-xl font-semibold mb-6 text-gray-900">Overall Readiness</h3>
          <div className="flex justify-center">
            <CircularProgress value={72} max={100} size={200} />
          </div>
        </Card>

        {/* Skill Breakdown */}
        <Card>
          <h3 className="text-xl font-semibold mb-6 text-gray-900">Skill Breakdown</h3>
          <SkillRadarChart />
        </Card>

        {/* Continue Practice */}
        <Card>
          <h3 className="text-xl font-semibold mb-4 text-gray-900">Continue Practice</h3>
          <div className="space-y-4">
            <div>
              <p className="text-lg font-medium text-gray-900 mb-2">Dynamic Programming</p>
              <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                <span>Progress</span>
                <span>3/10 completed</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div 
                  className="bg-primary h-2.5 rounded-full transition-all duration-500"
                  style={{ width: '30%' }}
                ></div>
              </div>
            </div>
            <button className="w-full flex items-center justify-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark transition-colors duration-200 font-medium">
              Continue
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </Card>

        {/* Weekly Goals */}
        <Card>
          <h3 className="text-xl font-semibold mb-4 text-gray-900">Weekly Goals</h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-600">Problems Solved</span>
                <span className="font-medium text-gray-900">12/20 this week</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div 
                  className="bg-primary h-2.5 rounded-full transition-all duration-500"
                  style={{ width: '60%' }}
                ></div>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-3">Activity This Week</p>
              <div className="flex gap-2">
                {days.map((day, index) => (
                  <div key={day} className="flex-1 flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-medium transition-colors duration-200 ${
                        activeDays.includes(index)
                          ? 'bg-primary text-white'
                          : 'bg-gray-200 text-gray-500'
                      }`}
                    >
                      {day.charAt(0)}
                    </div>
                    <span className="text-xs text-gray-500 mt-1">{day}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* Upcoming Assessments - Full Width */}
        <Card className="lg:col-span-2">
          <h3 className="text-xl font-semibold mb-4 text-gray-900">Upcoming Assessments</h3>
          <div className="space-y-4">
            {/* Assessment Item 1 */}
            <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
              <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 mb-1">DSA Mock Test</h4>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>Tomorrow, 10:00 AM</span>
                </div>
              </div>
            </div>

            {/* Assessment Item 2 */}
            <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
              <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 mb-1">System Design Review</h4>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>Wed, 2:00 PM</span>
                </div>
              </div>
            </div>

            {/* Assessment Item 3 */}
            <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
              <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 mb-1">HR Interview Prep</h4>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>Friday, 11:00 AM</span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard

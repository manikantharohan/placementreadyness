import { CheckCircle2, AlertCircle } from 'lucide-react'

function SkillTag({ skill, confidence, onToggle, color }) {
  const isKnown = confidence === 'know'
  
  return (
    <div className="inline-flex items-center gap-2 group">
      <span className={`px-3 py-1 rounded-full text-sm font-medium ${color} transition-all duration-200 ${
        isKnown ? 'opacity-100' : 'opacity-75'
      }`}>
        {skill}
      </span>
      <button
        onClick={() => onToggle(skill)}
        className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium transition-all duration-200 ${
          isKnown
            ? 'bg-green-100 text-green-700 hover:bg-green-200'
            : 'bg-orange-100 text-orange-700 hover:bg-orange-200'
        }`}
        title={isKnown ? 'Mark as "Need practice"' : 'Mark as "I know this"'}
      >
        {isKnown ? (
          <>
            <CheckCircle2 className="w-3 h-3" />
            <span>I know</span>
          </>
        ) : (
          <>
            <AlertCircle className="w-3 h-3" />
            <span>Practice</span>
          </>
        )}
      </button>
    </div>
  )
}

export default SkillTag

import React from 'react'

function TrackerCard({ item, onToggle }) {
  return (
    <button
      className="tracker-card"
      onClick={onToggle}
      style={{ '--tone': item.color, '--progress': `${item.progress}%` }}
      type="button"
    >
      <div className="tracker-icon" aria-hidden>
        {item.icon}
      </div>
      <div className="tracker-body">
        <h3>{item.label}</h3>
        {item.timeSince ? (
          <>
            <p className="time-since">{item.timeSince}</p>
            <p className="next-time">{item.nextSuggestion}</p>
          </>
        ) : (
          <p>Tap to log first activity</p>
        )}
      </div>
      <div className="progress-ring" aria-label={`${item.label} progress ${item.progress}%`}>
        <span>{item.progress}%</span>
      </div>
    </button>
  )
}

export default TrackerCard

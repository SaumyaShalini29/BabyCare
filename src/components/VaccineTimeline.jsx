import React from 'react'

const statusClass = {
  completed: 'vax-completed',
  upcoming: 'vax-upcoming',
  missed: 'vax-missed',
}

const statusLabel = {
  completed: 'Completed',
  upcoming: 'Upcoming',
  missed: 'Missed',
}

function VaccineTimeline({ items, onToggle }) {
  return (
    <div className="vaccine-list">
      {items.map((item) => (
        <div key={item.id} className={`vax-row ${statusClass[item.status]}`}>
          <div className="vax-meta">
            <span className="vax-bullet" aria-hidden />
            <strong>{item.label}</strong>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="vax-pill">{statusLabel[item.status]}</span>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <input
                type="checkbox"
                checked={item.status === 'completed'}
                onChange={() => onToggle?.(item.id)}
                aria-label={`Mark ${item.label} as completed`}
              />
              <span className="muted">Done</span>
            </label>
          </div>
        </div>
      ))}
    </div>
  )
}

export default VaccineTimeline

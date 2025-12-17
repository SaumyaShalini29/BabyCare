import React from 'react'

function MilestoneTimeline({ items, onEdit, onToggle }) {
  return (
    <div className="milestone-strip">
      {items.map((item, index) => (
        <div key={item.id} className={`mile-card ${item.status}`} style={{ '--i': index }}>
          <div className="dot" aria-hidden />
          <div className="label">{item.status === 'completed' ? 'Completed' : item.status === 'in-progress' ? 'In progress' : 'Upcoming'}</div>
          <div
            className="editable"
            contentEditable
            suppressContentEditableWarning
            onBlur={(e) => onEdit(item.id, e.target.innerText.trim() || item.label)}
            aria-label={`${item.label} editable`}
          >
            {item.label}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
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

export default MilestoneTimeline

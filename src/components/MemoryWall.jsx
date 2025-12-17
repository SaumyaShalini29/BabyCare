import React from 'react'

function MemoryWall({ items }) {
  const tilts = ['-2deg', '1deg', '2.5deg', '-1.5deg']

  if (!items || items.length === 0) {
    return (
      <div className="empty-state">
        <p>No memories yet 💭</p>
        <small>Add your first memory to see it here</small>
      </div>
    )
  }

  return (
    <div className="memory-grid">
      {items.map((item, idx) => (
        <article
          key={item.id}
          className="memory-card"
          style={{
            '--tilt': tilts[idx % tilts.length],
            borderTop: `6px solid ${item.tone}`
          }}
        >
          <span className="date">{item.date}</span>

          {item.imageUrl ? (
            <div className="memory-image" aria-hidden>
              <img
                src={item.imageUrl}
                alt={item.title}
                style={{ width: '100%', borderRadius: 8 }}
              />
            </div>
          ) : (
            <div className="memory-emoji" aria-hidden>
              {item.emoji}
            </div>
          )}

          <h3 className="memory-title">{item.title}</h3>
          <p className="memory-note">{item.note}</p>
        </article>
      ))}
    </div>
  )
}

export default MemoryWall

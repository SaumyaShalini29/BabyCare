import React from 'react'

function BabyHeader({ name, age, moodTag, themeName }) {
  return (
    <header className="hero">
      <span className="floating-icon">🍼</span>
      <span className="floating-icon">🧸</span>
      <span className="floating-icon">⭐</span>
      <span className="floating-icon">🌙</span>

      <div className="baby-badge">
        <span role="img" aria-label="baby face">
          👶
        </span>
        <span>{name}</span>
        <span className="baby-age">{age}</span>
      </div>

      <h1>BabyGlow • Aesthetic Care UI</h1>
      <p className="text-sm">{moodTag}</p>

      <div className="hero-footer">
        <span className="hero-chip">Theme: {themeName}</span>
        <span className="hero-chip">Pure frontend • No backend</span>
        <span className="hero-chip">Animations + UX focus</span>
      </div>
    </header>
  )
}

export default BabyHeader

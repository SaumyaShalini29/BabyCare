import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useBaby } from '../context/BabyContext'

// ✅ images import
import babyIcon from '../pic/pic/pic.jpg'
import bgImage from '../pic/pic/background.webp' // agar background bhi isi folder me hai

function HomePage() {
  const { babyProfile, updateBabyProfile, getAgeLabel } = useBaby()
  const [isEditing, setIsEditing] = useState(!babyProfile.name || babyProfile.name === 'Baby')
  const [editName, setEditName] = useState(babyProfile.name)
  const [editAge, setEditAge] = useState(babyProfile.ageGroup)

  const handleSave = () => {
    updateBabyProfile(editName, editAge)
    setIsEditing(false)
  }

  return (
    <div className="page-content">
      {/* ✅ Background image applied here */}
      <div
        className="welcome-section"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Floating icons */}
        <span className="floating-icon" style={{ fontSize: '3.5rem' }}>🍼</span>

        {/* 🧸 replaced with image */}
        <span className="floating-icon">
          <img
            src={babyIcon}
            alt="baby"
            style={{
              width: '15.5rem',
              height: '17.5rem',
              borderRadius: '50%',
              objectFit: 'cover'
            }}
          />
        </span>

        <span className="floating-icon" style={{ fontSize: '3.5rem' }}>⭐</span>
    

        {isEditing ? (
          <div className="baby-setup-form">
            <h2>Welcome! Tell us about your baby 👶</h2>

            <div className="form-group">
              <label htmlFor="baby-name">Baby's Name:</label>
              <input
                id="baby-name"
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                placeholder="Enter baby's name"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="baby-age-group">Age Group:</label>
              <select
                id="baby-age-group"
                value={editAge}
                onChange={(e) => setEditAge(e.target.value)}
                className="form-select"
              >
                <option value="0-3m">0–3 months (Newborn)</option>
                <option value="3-6m">3–6 months</option>
                <option value="6-12m">6–12 months</option>
                <option value="12-24m">1–2 years</option>
                <option value="24-36m">2–3 years</option>
              </select>
            </div>

            <button onClick={handleSave} className="save-btn">
              Save Profile
            </button>
          </div>
        ) : (
          <>
            <div className="baby-badge" onClick={() => setIsEditing(true)}>
              <span role="img" aria-label="baby face">👶</span>
              <span>{babyProfile.name}</span>
              <span className="baby-age">{getAgeLabel(babyProfile.ageGroup)}</span>
            </div>

            <p className="edit-hint" onClick={() => setIsEditing(true)}>
              Click to edit profile
            </p>
          </>
        )}

        <h1 className="page-title">BabyGlow</h1>
        <p className="page-subtitle">Baby Care</p>
      </div>

      {/* Navigation */}
      <div className="nav-grid">
        <Link to="/trackers" className="nav-card">
          <div className="nav-icon">🍼</div>
          <h3>Quick Trackers</h3>
          <p>Feed, sleep and diaper logs with smart suggestions</p>
        </Link>

        <Link to="/milestones" className="nav-card">
          <div className="nav-icon">⭐</div>
          <h3>Milestones</h3>
          <p>Horizontal timeline with editable text</p>
        </Link>

        <Link to="/vaccines" className="nav-card">
          <div className="nav-icon">💉</div>
          <h3>Vaccinations</h3>
          <p>Visual status flow (completed / upcoming / missed)</p>
        </Link>

        <Link to="/memories" className="nav-card">
          <div className="nav-icon">📸</div>
          <h3>Memory Wall</h3>
          <p>Polaroid-style photo cards with hover effects</p>
        </Link>

        <Link to="/settings" className="nav-card">
          <div className="nav-icon">🎨</div>
          <h3>Theme Playground</h3>
          <p>Light / Dark / Pink themes, fonts, radius slider</p>
        </Link>
      </div>
    </div>
  )
}

export default HomePage

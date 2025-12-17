import React from 'react'
import { NavLink } from 'react-router-dom'

function Navigation() {
  return (
    <nav className="main-nav">
      <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} end>
        <span className="nav-link-icon">🏠</span>
        <span className="nav-link-label">Home</span>
      </NavLink>
      <NavLink to="/trackers" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
        <span className="nav-link-icon">🍼</span>
        <span className="nav-link-label">Trackers</span>
      </NavLink>
      <NavLink to="/milestones" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
        <span className="nav-link-icon">⭐</span>
        <span className="nav-link-label">Milestones</span>
      </NavLink>
      <NavLink to="/vaccines" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
        <span className="nav-link-icon">💉</span>
        <span className="nav-link-label">Vaccines</span>
      </NavLink>
      <NavLink to="/memories" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
        <span className="nav-link-icon">📸</span>
        <span className="nav-link-label">Memories</span>
      </NavLink>
      <NavLink to="/settings" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
        <span className="nav-link-icon">🎨</span>
        <span className="nav-link-label">Settings</span>
      </NavLink>
    </nav>
  )
}

export default Navigation

import React from 'react'
import ThemeSwitcher from '../components/ThemeSwitcher'

function SettingsPage({ themeKey, setThemeKey, fontKey, setFontKey, radius, setRadius, themeName }) {
  return (
    <div className="page-content">
      <header className="page-header">
        <div>
          <p className="eyebrow">Play with styling</p>
          <h1 className="page-title">Theme Playground</h1>
        </div>
        <span className="badge">Live CSS vars</span>
      </header>

      <ThemeSwitcher
        themeKey={themeKey}
        setThemeKey={setThemeKey}
        fontKey={fontKey}
        setFontKey={setFontKey}
        radius={radius}
        setRadius={setRadius}
      />

      <div className="info-box" style={{ marginTop: '20px' }}>
        <p><strong>Current theme:</strong> {themeName}</p>
        <p><strong>Font style:</strong> {fontKey}</p>
        <p><strong>Border radius:</strong> {radius}px</p>
        <hr style={{ margin: '12px 0', border: 'none', borderTop: '1px solid rgba(0,0,0,0.08)' }} />
        <p>All changes are saved to localStorage and apply instantly using CSS variables. Shows CSS mastery!</p>
      </div>
    </div>
  )
}

export default SettingsPage

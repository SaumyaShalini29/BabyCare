import React from 'react'

const fontLabels = {
  rounded: 'Rounded / UI',
  editorial: 'Editorial',
  humanist: 'Humanist',
}

function ThemeSwitcher({ themeKey, setThemeKey, fontKey, setFontKey, radius, setRadius }) {
  return (
    <div className="theme-grid">
      <div>
        <p className="muted" style={{ margin: '0 0 8px' }}>Themes</p>
        <div className="theme-buttons">
          {['light', 'dusk', 'blush'].map((key) => (
            <button
              key={key}
              type="button"
              className={`theme-btn ${themeKey === key ? 'active' : ''}`}
              onClick={() => setThemeKey(key)}
            >
              <strong>{key === 'blush' ? 'Baby Pink' : key === 'dusk' ? 'Dusk' : 'Light'}</strong>
              <div className="swatch-row">
                <span className="swatch" style={{ background: key === 'light' ? '#7c9fff' : key === 'dusk' ? '#8acfff' : '#ff8fb1' }} />
                <span className="swatch" style={{ background: key === 'light' ? '#f8a6c4' : key === 'dusk' ? '#ffb0d7' : '#8cc4ff' }} />
                <span className="swatch" style={{ background: key === 'light' ? '#f6fbff' : key === 'dusk' ? '#13162a' : '#ffe1ed' }} />
                <span className="swatch" style={{ background: key === 'light' ? '#1e1f2b' : key === 'dusk' ? '#f7f8ff' : '#322233' }} />
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="field">
        <label htmlFor="font-select">Font style</label>
        <select
          id="font-select"
          value={fontKey}
          onChange={(e) => setFontKey(e.target.value)}
          style={{ padding: '10px', borderRadius: '10px', border: '1px solid rgba(0,0,0,0.08)' }}
        >
          {Object.entries(fontLabels).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="radius-slider">Button radius: {radius}px</label>
        <input
          id="radius-slider"
          className="slider"
          type="range"
          min="8"
          max="28"
          step="1"
          value={radius}
          onChange={(e) => setRadius(Number(e.target.value))}
        />
      </div>
    </div>
  )
}

export default ThemeSwitcher

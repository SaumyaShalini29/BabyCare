import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { BabyProvider } from './context/BabyContext'
import Navigation from './components/Navigation'
import HomePage from './pages/HomePage'
import TrackersPage from './pages/TrackersPage'
import MilestonesPage from './pages/MilestonesPage'
import VaccinesPage from './pages/VaccinesPage'
import MemoriesPage from './pages/MemoriesPage'
import SettingsPage from './pages/SettingsPage'
import './App.css'

const themePresets = {
  light: {
    name: 'Light',
    background: 'radial-gradient(circle at 10% 20%, #fef6ff, #f6fbff 40%, #f8f9ff)',
    card: 'rgba(255,255,255,0.82)',
    text: '#1e1f2b',
    muted: '#5f6278',
    accent: '#7c9fff',
    accent2: '#f8a6c4',
    shadow: '0 18px 50px rgba(95, 108, 255, 0.15)',
  },
  dusk: {
    name: 'Dusk',
    background: 'radial-gradient(circle at 30% 20%, #1f2337, #13162a 55%, #0f1224)',
    card: 'rgba(21,25,46,0.7)',
    text: '#f7f8ff',
    muted: '#a9b1d3',
    accent: '#8acfff',
    accent2: '#ffb0d7',
    shadow: '0 18px 50px rgba(0,0,0,0.45)',
  },
  blush: {
    name: 'Baby Pink',
    background: 'radial-gradient(circle at 20% 20%, #ffe8f3, #ffe1ed 45%, #ffd6e8)',
    card: 'rgba(255,255,255,0.86)',
    text: '#322233',
    muted: '#7a5878',
    accent: '#ff8fb1',
    accent2: '#8cc4ff',
    shadow: '0 18px 50px rgba(255, 143, 177, 0.25)',
  },
}

const fontPresets = {
  rounded: "'Segoe UI', 'SF Pro Rounded', 'Helvetica Neue', Arial, sans-serif",
  editorial: "'Georgia', 'Playfair Display', 'Times New Roman', serif",
  humanist: "'Trebuchet MS', 'Gill Sans', 'Inter', system-ui, sans-serif",
}

const defaultTrackers = [
  { id: 'feed', label: 'Feeding', icon: '🍼', color: '#8cc4ff', progress: 40 },
  { id: 'sleep', label: 'Sleep', icon: '😴', color: '#c6b5ff', progress: 55 },
  { id: 'diaper', label: 'Diaper', icon: '👶', color: '#ffb8d2', progress: 70 },
]

const trackerPalette = ['#8cc4ff', '#f8a6c4', '#c6b5ff', '#a7f0ba']

const defaultMilestones = [
  { id: 'smile', label: 'First smile', status: 'completed' },
  { id: 'crawl', label: 'Started crawling', status: 'in-progress' },
  { id: 'step', label: 'First steps', status: 'upcoming' },
  { id: 'word', label: 'Said “mama”', status: 'upcoming' },
]

const defaultVaccines = [
  { id: 'birth', label: 'HepB (Birth)', status: 'completed', age: '0m' },
  { id: 'two', label: 'DTaP', status: 'completed', age: '2m' },
  { id: 'four', label: 'PCV', status: 'upcoming', age: '4m' },
  { id: 'six', label: 'Rotavirus', status: 'upcoming', age: '6m' },
  { id: 'miss', label: 'Flu Shot', status: 'missed', age: '8m' },
]

const defaultMemories = [
  { id: 'giggle', title: 'First giggle', date: 'Mar 12', note: 'Could not stop laughing at peek-a-boo.', tone: 'var(--accent)', emoji: '😄' },
  { id: 'park', title: 'Park day', date: 'Apr 04', note: 'Touched grass and loved the breeze.', tone: '#8cc4ff', emoji: '🍃' },
  { id: 'nap', title: 'Sunset nap', date: 'Apr 22', note: 'Longest calm nap on mum’s shoulder.', tone: '#f8a6c4', emoji: '🌅' },
  { id: 'splash', title: 'Splash time', date: 'May 03', note: 'Mini bubble bath champion.', tone: '#c6b5ff', emoji: '🫧' },
]

function App() {
  const [themeKey, setThemeKey] = useState(() => localStorage.getItem('bg-theme') || 'light')
  const [fontKey, setFontKey] = useState(() => localStorage.getItem('bg-font') || 'rounded')
  const [radius, setRadius] = useState(() => Number(localStorage.getItem('bg-radius')) || 16)
  const [trackers, setTrackers] = useState(defaultTrackers)
  const [milestones, setMilestones] = useState(defaultMilestones)
  const [vaccines, setVaccines] = useState(defaultVaccines)
  const [memories, setMemories] = useState(defaultMemories)

  useEffect(() => {
    localStorage.setItem('bg-theme', themeKey)
    localStorage.setItem('bg-font', fontKey)
    localStorage.setItem('bg-radius', String(radius))
  }, [themeKey, fontKey, radius])

  const theme = themePresets[themeKey]
  const cssVars = useMemo(
    () => ({
      '--bg': theme.background,
      '--card': theme.card,
      '--text': theme.text,
      '--muted': theme.muted,
      '--accent': theme.accent,
      '--accent-2': theme.accent2,
      '--shadow': theme.shadow,
      '--radius': `${radius}px`,
      '--font-body': fontPresets[fontKey],
    }),
    [theme, fontKey, radius],
  )

  return (
    <BabyProvider>
      <Router>
        <div className="app-shell" style={cssVars}>
          <Navigation />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/trackers" element={<TrackersPage />} />
            <Route path="/milestones" element={<MilestonesPage />} />
            <Route path="/vaccines" element={<VaccinesPage />} />
            <Route path="/memories" element={<MemoriesPage />} />
            <Route
              path="/settings"
              element={
                <SettingsPage
                  themeKey={themeKey}
                  setThemeKey={setThemeKey}
                  fontKey={fontKey}
                  setFontKey={setFontKey}
                  radius={radius}
                  setRadius={setRadius}
                  themeName={theme.name}
                />
              }
            />
          </Routes>
        </div>
      </Router>
    </BabyProvider>
  )
}

export default App

import React, { useState, useEffect } from 'react'
import TrackerCard from '../components/TrackerCard'
import { useBaby } from '../context/BabyContext'

const trackerPalette = ['#8cc4ff', '#f8a6c4', '#c6b5ff', '#a7f0ba']

function TrackersPage() {
  const { babyProfile, babyAge, getIntervals } = useBaby()
  const intervals = getIntervals(babyAge)
  const [now, setNow] = useState(() => Date.now())
  
  const [trackers, setTrackers] = useState(() => {
    const saved = localStorage.getItem('baby-trackers')
    return saved ? JSON.parse(saved) : [
      { id: 'feed', label: 'Feeding', icon: '🍼', color: '#8cc4ff', lastTime: null, count: 0 },
      { id: 'sleep', label: 'Sleep', icon: '😴', color: '#c6b5ff', lastTime: null, count: 0 },
      { id: 'diaper', label: 'Diaper', icon: '👶', color: '#ffb8d2', lastTime: null, count: 0 },
    ]
  })

  useEffect(() => {
    localStorage.setItem('baby-trackers', JSON.stringify(trackers))
  }, [trackers])

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 30000)
    return () => clearInterval(id)
  }, [])

  const getTimeSince = (lastTime) => {
    if (!lastTime) return null
    const diff = now - lastTime
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    if (hours > 0) return `${hours}h ${mins}m ago`
    return `${mins}m ago`
  }

  const getNextSuggestion = (id, lastTime) => {
    if (!lastTime) return 'No data yet'
    const diff = now - lastTime
    const minutesPassed = Math.floor(diff / 60000)
    const interval = intervals[id]
    const remaining = interval - minutesPassed
    if (remaining <= 0) return '⚠️ Due now!'
    const hours = Math.floor(remaining / 60)
    const mins = remaining % 60
    if (hours > 0) return `Next in ${hours}h ${mins}m`
    return `Next in ${mins}m`
  }

  const logActivity = (id) => {
    setTrackers((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              lastTime: Date.now(),
              count: item.count + 1,
              color:
                trackerPalette[(trackerPalette.indexOf(item.color) + 1) % trackerPalette.length] ||
                trackerPalette[0],
            }
          : item,
      ),
    )
  }

  const resetTracker = (id) => {
    setTrackers((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, lastTime: null, count: 0 }
          : item,
      ),
    )
  }

  return (
    <div className="page-content">
      <header className="page-header">
        <div>
          <p className="eyebrow">Smart tracking with age-based suggestions</p>
          <h1 className="page-title">Quick Trackers for {babyProfile.name}</h1>
        </div>
        <span className="badge">Real-time tracking</span>
      </header>

      <div className="tracker-grid">
        {trackers.map((item) => {
          const timeSince = getTimeSince(item.lastTime)
          const nextSuggestion = getNextSuggestion(item.id, item.lastTime)
          const minutesSince = item.lastTime ? Math.floor((now - item.lastTime) / 60000) : 0
          const progress = item.lastTime 
            ? Math.min(100, Math.round((minutesSince / intervals[item.id]) * 100))
            : 0

          return (
            <div key={item.id} className="tracker-container">
              <TrackerCard 
                item={{ ...item, progress, timeSince, nextSuggestion }} 
                onToggle={() => logActivity(item.id)} 
              />
              {item.lastTime && (
                <button 
                  className="reset-btn" 
                  onClick={() => resetTracker(item.id)}
                  title="Reset tracker"
                >
                  Reset
                </button>
              )}
            </div>
          )
        })}
      </div>

      <div className="info-box">
        <p><strong>Age-based intervals:</strong> Feed every {Math.floor(intervals.feed / 60)}h {intervals.feed % 60 > 0 ? `${intervals.feed % 60}m` : ''} • Sleep every {Math.floor(intervals.sleep / 60)}h {intervals.sleep % 60 > 0 ? `${intervals.sleep % 60}m` : ''} • Diaper every {Math.floor(intervals.diaper / 60)}h {intervals.diaper % 60 > 0 ? `${intervals.diaper % 60}m` : ''}</p>
        <p><strong>How it works:</strong> Tap cards to log activity. App suggests next activity time based on {babyProfile.name}'s age. Update age on Home page to recalibrate.</p>
        {trackers.some(t => t.count > 0) && (
          <p><strong>Today's count:</strong> {trackers.map(t => `${t.icon} ${t.count}`).join(' • ')}</p>
        )}
      </div>
    </div>
  )
}

export default TrackersPage

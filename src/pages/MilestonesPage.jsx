import React, { useEffect, useMemo, useState } from 'react'
import MilestoneTimeline from '../components/MilestoneTimeline'
import { useBaby } from '../context/BabyContext'


// Age-group UI-only schedules (not medical guidance)
const milestoneSchedulesByAge = {
  '0-3m': [
    { id: 'smile', label: 'First smile', status: 'upcoming' },
    { id: 'track', label: 'Tracks faces/objects', status: 'upcoming' },
  ],
  '3-6m': [
    { id: 'roll', label: 'Rolls over', status: 'upcoming' },
    { id: 'babble', label: 'Babbling sounds', status: 'upcoming' },
  ],
  '6-12m': [
    { id: 'crawl', label: 'Started crawling', status: 'upcoming' },
    { id: 'stand', label: 'Stands with support', status: 'upcoming' },
    { id: 'word', label: 'Says first word', status: 'upcoming' },
  ],
  '12-24m': [
    { id: 'walk', label: 'Walks independently', status: 'upcoming' },
    { id: 'stack', label: 'Stacks blocks', status: 'upcoming' },
    { id: 'two-words', label: 'Two-word phrases', status: 'upcoming' },
  ],
  '24-36m': [
    { id: 'run', label: 'Runs steadily', status: 'upcoming' },
    { id: 'count', label: 'Counts simple numbers', status: 'upcoming' },
    { id: 'potty', label: 'Starts potty training', status: 'upcoming' },
  ],
}

function MilestonesPage() {
  const { babyProfile, babyAge } = useBaby()

  const MilestonesContent = ({ babyAge }) => {
    const storageKey = `baby-milestones-${babyAge}`
    const [milestones, setMilestones] = useState(() => {
      const saved = localStorage.getItem(storageKey)
      return saved ? JSON.parse(saved) : (milestoneSchedulesByAge[babyAge])
    })

    useEffect(() => {
      localStorage.setItem(storageKey, JSON.stringify(milestones))
    }, [milestones, storageKey])

    const updateMilestone = (id, label) => {
      setMilestones((prev) => prev.map((m) => (m.id === id ? { ...m, label } : m)))
    }

    const toggleMilestone = (id) => {
      setMilestones((prev) => prev.map((m) => (
        m.id === id
          ? { ...m, status: m.status === 'completed' ? 'upcoming' : 'completed' }
          : m
      )))
    }

    const nextDue = useMemo(() => {
      // First upcoming in list = due next
      const upcoming = milestones.filter((m) => m.status === 'upcoming')
      return upcoming[0] || null
    }, [milestones])

    return (
      <>
        <MilestoneTimeline items={milestones} onEdit={updateMilestone} onToggle={toggleMilestone} />

        {nextDue && (
          <div className="info-box" style={{ marginTop: 12 }}>
            <p><strong>Due now:</strong> {nextDue.label}</p>
          </div>
        )}
      </>
    )
  }

  return (
    <div className="page-content">
      <header className="page-header">
        <div>
          <h1 className="page-title">{babyProfile.name}'s Milestone Timeline</h1>
        </div>
      </header>

      <MilestonesContent key={babyAge} babyAge={babyAge} />

      <div className="info-box">
        <p><strong>Tip:</strong> Click on any milestone text to edit it. Changes are instant - perfect for showcasing frontend interactivity!</p>
      </div>
    </div>
  )
}

export default MilestonesPage

import React, { useEffect, useMemo, useState } from 'react'
import VaccineTimeline from '../components/VaccineTimeline'
import { useBaby } from '../context/BabyContext'

const defaultVaccines = [
  { id: 'birth', label: 'HepB (Birth)', status: 'completed', age: '0m' },
  { id: 'two', label: 'DTaP', status: 'completed', age: '2m' },
  { id: 'four', label: 'PCV', status: 'upcoming', age: '4m' },
  { id: 'six', label: 'Rotavirus', status: 'upcoming', age: '6m' },
  { id: 'miss', label: 'Flu Shot', status: 'missed', age: '8m' },
]

// Simplified age-group schedules (UI only; not medical advice)
const schedulesByAge = {
  '0-3m': [
    { id: 'birth', label: 'HepB (Birth)', age: '0m', status: 'upcoming' },
    { id: 'dtap-2', label: 'DTaP', age: '2m', status: 'upcoming' },
    { id: 'pcv-2', label: 'PCV', age: '2m', status: 'upcoming' },
    { id: 'rota-2', label: 'Rotavirus', age: '2m', status: 'upcoming' },
  ],
  '3-6m': [
    { id: 'dtap-4', label: 'DTaP', age: '4m', status: 'upcoming' },
    { id: 'pcv-4', label: 'PCV', age: '4m', status: 'upcoming' },
    { id: 'rota-4', label: 'Rotavirus', age: '4m', status: 'upcoming' },
    { id: 'dtap-6', label: 'DTaP', age: '6m', status: 'upcoming' },
    { id: 'pcv-6', label: 'PCV', age: '6m', status: 'upcoming' },
    { id: 'flu-6', label: 'Influenza', age: '6m', status: 'upcoming' },
  ],
  '6-12m': [
    { id: 'flu-9', label: 'Influenza', age: '9m', status: 'upcoming' },
    { id: 'mmr-12', label: 'MMR', age: '12m', status: 'upcoming' },
    { id: 'var-12', label: 'Varicella', age: '12m', status: 'upcoming' },
    { id: 'hepa-12', label: 'HepA', age: '12m', status: 'upcoming' },
  ],
  '12-24m': [
    { id: 'hepa-18', label: 'HepA (2nd)', age: '18m', status: 'upcoming' },
    { id: 'flu-12-24', label: 'Annual Flu', age: '12-24m', status: 'upcoming' },
  ],
  '24-36m': [
    { id: 'flu-24-36', label: 'Annual Flu', age: '24-36m', status: 'upcoming' },
    { id: 'boost-30', label: 'Boosters (if due)', age: '30m', status: 'upcoming' },
  ],
}

function VaccinesPage() {
  const { babyProfile, babyAge } = useBaby()

  const VaccinesContent = ({ babyAge }) => {
    const storageKey = `baby-vaccines-${babyAge}`
    const [vaccines, setVaccines] = useState(() => {
      const saved = localStorage.getItem(storageKey)
      return saved ? JSON.parse(saved) : schedulesByAge[babyAge] || defaultVaccines
    })

    // Persist on change
    useEffect(() => {
      localStorage.setItem(storageKey, JSON.stringify(vaccines))
    }, [vaccines, storageKey])

    const toggleComplete = (id) => {
      setVaccines((prev) =>
        prev.map((v) =>
          v.id === id
            ? { ...v, status: v.status === 'completed' ? 'upcoming' : 'completed' }
            : v,
        ),
      )
    }

    const nextVaccine = useMemo(() => {
      const parseAge = (a) => {
        if (a.includes('-')) return parseInt(a.split('-')[0], 10)
        return parseInt(a.replace('m', ''), 10)
      }
      const upcoming = vaccines.filter((v) => v.status === 'upcoming')
      upcoming.sort((a, b) => parseAge(a.age) - parseAge(b.age))
      return upcoming[0] || null
    }, [vaccines])

    return (
      <>
        <header className="page-header">
          <div>
            <h1 className="page-title">Vaccination Timeline for {babyProfile.name}</h1>
          </div>
        </header>

        <VaccineTimeline items={vaccines} onToggle={toggleComplete} />

        {nextVaccine && (
          <div className="info-box" style={{ marginTop: 12 }}>
            <p><strong>Next vaccine:</strong> {nextVaccine.label}</p>
          </div>
        )}

        <div className="info-box">
          <p><strong>Color coding:</strong> Green = Completed, Blue = Upcoming, Red = Missed. UI demo only; data saves per age group.</p>
        </div>
      </>
    )
  }

  return (
    <div className="page-content">
      <VaccinesContent key={babyAge} babyAge={babyAge} />
    </div>
  )
}

export default VaccinesPage

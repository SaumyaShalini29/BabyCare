import React, { createContext, useState, useEffect } from 'react'

export const BabyContext = createContext()

export function BabyProvider({ children }) {
  const [babyProfile, setBabyProfile] = useState(() => {
    const saved = localStorage.getItem('baby-profile')
    return saved
      ? JSON.parse(saved)
      : {
          name: 'Baby',
          ageGroup: '0-3m',
          birthDate: null,
        }
  })

  const [babyAge, setBabyAge] = useState(() => {
    return localStorage.getItem('baby-age') || '0-3m'
  })

  // Age groups intervals
  const ageIntervals = {
    '0-3m': { feed: 120, sleep: 180, diaper: 120, label: '0-3 months (Newborn)' },
    '3-6m': { feed: 150, sleep: 210, diaper: 150, label: '3-6 months' },
    '6-12m': { feed: 180, sleep: 240, diaper: 180, label: '6-12 months' },
    '12-24m': { feed: 240, sleep: 300, diaper: 240, label: '1-2 years' },
    '24-36m': { feed: 300, sleep: 360, diaper: 300, label: '2-3 years' },
  }

  useEffect(() => {
    localStorage.setItem('baby-profile', JSON.stringify(babyProfile))
  }, [babyProfile])

  useEffect(() => {
    localStorage.setItem('baby-age', babyAge)
  }, [babyAge])

  const updateBabyProfile = (name, ageGroup) => {
    setBabyProfile({
      name: name || 'Baby',
      ageGroup: ageGroup || '0-3m',
      birthDate: new Date().toISOString(),
    })
    setBabyAge(ageGroup || '0-3m')
  }

  const getAgeLabel = (ageGroup) => {
    return ageIntervals[ageGroup]?.label || 'Age Unknown'
  }

  const getIntervals = (ageGroup) => {
    return ageIntervals[ageGroup] || ageIntervals['0-3m']
  }

  return (
    <BabyContext.Provider
      value={{
        babyProfile,
        updateBabyProfile,
        babyAge,
        setBabyAge,
        getAgeLabel,
        getIntervals,
        ageIntervals,
      }}
    >
      {children}
    </BabyContext.Provider>
  )
}

export function useBaby() {
  const context = React.useContext(BabyContext)
  if (!context) {
    throw new Error('useBaby must be used within BabyProvider')
  }
  return context
}

import React, { useEffect, useState } from 'react'
import MemoryWall from '../components/MemoryWall'
import { useBaby } from '../context/BabyContext'

function MemoriesPage() {
  const { babyProfile, babyAge } = useBaby()

  const MemoriesContent = ({ babyAge }) => {
    const storageKey = `baby-memories-${babyAge}`

    const [memories, setMemories] = useState(() => {
      const saved = localStorage.getItem(storageKey)
      return saved ? JSON.parse(saved) : []
    })

    const [form, setForm] = useState({
      title: '',
      date: '',
      note: '',
      emoji: '',
      tone: '',
      imageUrl: ''
    })

    useEffect(() => {
      localStorage.setItem(storageKey, JSON.stringify(memories))
    }, [memories, storageKey])

    const handleImage = (file) => {
      if (!file) return
      const reader = new FileReader()
      reader.onload = () =>
        setForm((f) => ({ ...f, imageUrl: reader.result }))
      reader.readAsDataURL(file)
    }

    const addMemory = (e) => {
      e.preventDefault()

      if (!form.title || !form.date) return

      const newItem = {
        id: crypto.randomUUID(),
        title: form.title,
        date: new Date(form.date).toLocaleDateString(undefined, {
          month: 'short',
          day: '2-digit'
        }),
        note: form.note,
        emoji: form.emoji,
        tone: form.tone,
        imageUrl: form.imageUrl || null
      }

      setMemories((prev) => [newItem, ...prev])
      setForm({ title: '', date: '', note: '', emoji: '', tone: '', imageUrl: '' })
    }

    return (
      <>
        <header className="page-header">
          <h1 className="page-title">{babyProfile.name}'s Memory Wall</h1>
        </header>

        <form className="panel" onSubmit={addMemory} style={{ display: 'grid', gap: 8 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 140px', gap: 8 }}>
            <input
              type="text"
              placeholder="Title *"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              required
            />
          </div>

          <textarea
            placeholder="Note (optional)"
            value={form.note}
            onChange={(e) => setForm({ ...form, note: e.target.value })}
          />

          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <input type="file" accept="image/*" onChange={(e) => handleImage(e.target.files?.[0])} />
            <input
              type="text"
              placeholder="Emoji (optional)"
              value={form.emoji}
              onChange={(e) => setForm({ ...form, emoji: e.target.value })}
              style={{ width: 90 }}
            />
            <input
              type="color"
              value={form.tone || '#ffffff'}
              onChange={(e) => setForm({ ...form, tone: e.target.value })}
            />
            <button type="submit" className="btn">Add Memory</button>
          </div>
        </form>

        <MemoryWall items={memories} />
      </>
    )
  }

  return (
    <div className="page-content">
      <MemoriesContent key={babyAge} babyAge={babyAge} />
    </div>
  )
}

export default MemoriesPage

import React, { useEffect, useState } from 'react'

export default function App() {
  const [messages, setMessages] = useState([])
  const [newMsg, setNewMsg] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  async function load() {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/messages')
      const data = await res.json()
      setMessages(data)
    } catch (e) {
      setError(String(e))
    } finally {
      setLoading(false)
    }
  }

  async function addMessage(e) {
    e.preventDefault()
    if (!newMsg.trim()) return

    await fetch('/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: newMsg })
    })

    setNewMsg('')
    load()
  }

  useEffect(() => {
    load()
  }, [])

  return (
    <div style={{ fontFamily: 'system-ui', padding: 24, maxWidth: 720, margin: '0 auto' }}>
      <h1>React + Spring Boot + MySQL</h1>
      <p>
        Frontend runs on <b>localhost:3000</b> and calls the backend through a proxy.
      </p>

      {loading && <p>Loading…</p>}
      {error && <p style={{ color: 'crimson' }}>Error: {error}</p>}

      <h2>Messages</h2>
      <ul>
        {messages.map(m => (
          <li key={m.id}>{m.content}</li>
        ))}
      </ul>

      <form onSubmit={addMessage} style={{ marginTop: 16, display: 'flex', gap: 8 }}>
        <input
          value={newMsg}
          onChange={e => setNewMsg(e.target.value)}
          placeholder="Write a message..."
          style={{ flex: 1, padding: 8 }}
        />
        <button type="submit" style={{ padding: '8px 12px' }}>Add</button>
      </form>

      <button onClick={load} style={{ marginTop: 12, padding: '8px 12px' }}>
        Refresh
      </button>
    </div>
  )
}

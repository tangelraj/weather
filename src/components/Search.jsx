import { useState } from 'react'

export default function Search({ onSearch, onDetect }) {
  const [q, setQ] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!q.trim()) return
    onSearch(q.trim())
    setQ('')
  }

  return (
    <form onSubmit={handleSubmit} className="search-form">
      <input
        aria-label="Search city"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Enter city (e.g. London)"
      />
      <button type="submit">Search</button>
      <button type="button" onClick={onDetect}>Detect</button>
    </form>
  )
}

import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [hello, setHello] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('/api/hello')
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed: ${res.status}`)
        return res.json()
      })
      .then(setHello)
      .catch((err) => setError(err.message))
  }, [])

  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', padding: '2rem', maxWidth: 640, margin: '0 auto' }}>
      <h1>devin-sample-app</h1>
      <p>React frontend + Spring Boot backend + PostgreSQL.</p>

      <section style={{ marginTop: '2rem' }}>
        <h2>Backend status</h2>
        {error && <p style={{ color: 'crimson' }}>Could not reach backend: {error}</p>}
        {!error && !hello && <p>Loading from <code>/api/hello</code>…</p>}
        {hello && (
          <pre style={{ background: '#f4f4f4', padding: '1rem', borderRadius: 8 }}>
            {JSON.stringify(hello, null, 2)}
          </pre>
        )}
      </section>
    </main>
  )
}

export default App

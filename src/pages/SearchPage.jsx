import { useState } from 'react'
import { Link } from 'react-router-dom'
import { apiGet } from '../lib/api.js'
import RestingPage from '../components/RestingPage.jsx'

const KIND_LABELS = { customer: 'Customer', ticket: 'Ticket' }

export default function SearchPage() {
  const [text, setText] = useState('')
  const [searchedFor, setSearchedFor] = useState('')
  const [results, setResults] = useState([])
  const [status, setStatus] = useState('idle')

  function handleSubmit(event) {
    event.preventDefault()
    const query = text.trim()
    if (!query) return
    setSearchedFor(query)
    setStatus('loading')
    apiGet(`/api/support/search?q=${encodeURIComponent(query)}`)
      .then((hits) => {
        setResults(hits)
        setStatus('done')
      })
      .catch((error) => {
        setStatus(error.code === 'database_resting' ? 'resting' : 'error')
      })
  }

  if (status === 'resting') return <RestingPage />

  return (
    <main className="page">
      <header className="page-header">
        <h1>Support Compass</h1>
        <p className="muted">Type a product name, a customer or a word from a ticket.</p>
      </header>

      <form className="search-form" onSubmit={handleSubmit}>
        <input
          className="search-input"
          type="search"
          placeholder="For example: Content Hub"
          value={text}
          onChange={(event) => setText(event.target.value)}
          aria-label="Search customers and tickets"
        />
        <button className="button" type="submit" disabled={status === 'loading'}>
          Search
        </button>
      </form>

      {status === 'loading' && <p className="muted">Searching…</p>}
      {status === 'error' && <p className="notice">The search failed. Please try again.</p>}
      {status === 'done' && results.length === 0 && (
        <p className="muted">No customers or tickets match “{searchedFor}”.</p>
      )}

      {status === 'done' && results.length > 0 && (
        <ul className="results">
          {results.map((hit) => (
            <li key={`${hit.kind}-${hit.id}`}>
              <Link className="result-row" to={`/${hit.kind}/${hit.id}`}>
                <span className={`badge badge-${hit.kind}`}>{KIND_LABELS[hit.kind]}</span>
                <span className="result-text">
                  <span className="result-title">{hit.title}</span>
                  <span className="muted">{hit.subtitle}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { apiGet } from '../lib/api.js'
import RestingPage from '../components/RestingPage.jsx'

const RECORDS = {
  customer: {
    collection: 'customers',
    title: 'Customer',
    fields: [
      ['Product', 'product'],
      ['Region', 'region'],
      ['Contact', 'contactEmail'],
      ['Notes', 'notes'],
    ],
  },
  ticket: {
    collection: 'tickets',
    title: 'Ticket',
    fields: [
      ['Product', 'product'],
      ['Status', 'status'],
      ['Priority', 'priority'],
      ['Customer', 'customerName'],
      ['Escalated to', 'escalatedTo'],
      ['Summary', 'summary'],
    ],
  },
}

export default function RecordPage({ kind }) {
  const { id } = useParams()
  const config = RECORDS[kind]
  const [record, setRecord] = useState(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let active = true
    setStatus('loading')
    apiGet(`/api/support/${config.collection}/${id}`)
      .then((data) => {
        if (!active) return
        setRecord(data)
        setStatus('done')
      })
      .catch((error) => {
        if (!active) return
        setStatus(error.code === 'database_resting' ? 'resting' : 'error')
      })
    return () => {
      active = false
    }
  }, [config, id])

  if (status === 'resting') return <RestingPage />

  return (
    <main className="page">
      <Link className="back-link" to="/">
        ← Back to search
      </Link>

      {status === 'loading' && <p className="muted">Loading {config.title.toLowerCase()}…</p>}
      {status === 'error' && <p className="notice">This {config.title.toLowerCase()} could not be loaded.</p>}

      {status === 'done' && record && (
        <section className="record">
          <p className={`badge badge-${kind}`}>{config.title}</p>
          <h1>{kind === 'customer' ? record.name : record.title}</h1>
          <dl className="field-list">
            {config.fields.map(([label, key]) => (
              <div className="field" key={key}>
                <dt>{label}</dt>
                <dd>{record[key] || '—'}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
    </main>
  )
}

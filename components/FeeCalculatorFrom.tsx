'use client'

import { useState, FormEvent } from 'react'
import { estimateFee } from '@/lib/api'
import type { EstimateResponse } from '@/lib/type'
import ResultCard from './ResultCard'

export default function FeeCalculatorForm() {
  const [amount, setAmount] = useState('')
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [signatureCount, setSignatureCount] = useState(2)
  const [result, setResult] = useState<EstimateResponse | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setResult(null)
    setLoading(true)
    try {
      const data = await estimateFee({
        chain: 'tron',
        asset: 'TRX',
        amount,
        from,
        to,
        signatureCount,
      })
      setResult(data)
    } catch {
      setError('Unable to calculate the fee right now. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="estimator" aria-labelledby="estimator-title">
      <h2 id="estimator-title">Fee estimator preview</h2>
      <p className="support-text">
        Try the upcoming calculator experience. This is a test preview and the estimate may be inaccurate.
      </p>

      <form className="form" onSubmit={handleSubmit}>
        <div className="field-grid">
          <label className="field">
            <span className="field-label">Network</span>
            <select className="field-input" value="tron" onChange={() => {}}>
              <option value="tron">TRON</option>
            </select>
          </label>

          <label className="field">
            <span className="field-label">Asset</span>
            <select className="field-input" value="TRX" onChange={() => {}}>
              <option value="TRX">TRX</option>
            </select>
          </label>

          <label className="field">
            <span className="field-label">Amount</span>
            <input
              className="field-input"
              type="number"
              placeholder="100..."
              min="0.000000001"
              required
              value={amount}
              onChange={e => setAmount(e.target.value)}
            />
          </label>

          <label className="field">
            <span className="field-label">Signatures</span>
            <input
              className="field-input"
              type="number"
              min="1"
              step="1"
              value={signatureCount}
              onChange={e => setSignatureCount(Number(e.target.value))}
            />
          </label>

          <label className="field field-wide">
            <span className="field-label">From address</span>
            <input
              className="field-input"
              type="text"
              placeholder="T..."
              required
              value={from}
              onChange={e => setFrom(e.target.value)}
            />
          </label>

          <label className="field field-wide">
            <span className="field-label">To address</span>
            <input
              className="field-input"
              type="text"
              placeholder="T..."
              required
              value={to}
              onChange={e => setTo(e.target.value)}
            />
          </label>
        </div>

        <button className="submit-button" type="submit" disabled={loading}>
          {loading ? 'Calculating...' : 'Estimate fee'}
        </button>
      </form>

      {error && <p className="form-status" role="status">{error}</p>}

      <ResultCard result={result} />
    </section>
  )
}

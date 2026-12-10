import { useEffect, useState } from 'react'
import { Activity, ArrowUpRight, Calculator, Clock3, Database, Gauge, RefreshCw } from 'lucide-react'

const API = 'http://localhost:8080/api/pricings'
const initial = { underlyingPrice: 100, strikePrice: 100, riskFreeRate: 0.05, volatility: 0.2, timeToMaturity: 1, optionType: 'CALL' }
const money = n => Number(n).toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 4 })

export default function App() {
  const [form, setForm] = useState(initial)
  const [records, setRecords] = useState([])
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function loadHistory() {
    try {
      const res = await fetch(API)
      if (!res.ok) throw new Error('Could not load pricing history')
      setRecords(await res.json())
    } catch (e) { setError(e.message) }
  }
  useEffect(() => { loadHistory() }, [])

  function update(e) {
    const { name, value } = e.target
    setForm(current => ({ ...current, [name]: name === 'optionType' ? value : Number(value) }))
  }

  async function calculate(e) {
    e.preventDefault()
    setLoading(true); setError('')
    try {
      const res = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body.message || 'Pricing request failed. Check the inputs and backend.')
      }
      const data = await res.json()
      setResult(data)
      await loadHistory()
    } catch (e) { setError(e.message) }
    finally { setLoading(false) }
  }

  return <main className="shell">
    <header className="topbar">
      <a className="brand" href="#"><span className="brand-mark">P</span><span>Panama<span className="muted-brand">Matrix</span><small>QUANTITATIVE PRICING ENGINE</small></span></a>
      <div className="top-status"><span className="live-dot" /> LOCAL ENVIRONMENT <span className="version">v0.1</span></div>
    </header>

    <section className="hero">
      <div><div className="eyebrow"><Activity size={14}/> QUANTITATIVE FINANCE / PRICING</div>
        <h1>Pricing intelligence,<br/><em>engineered for speed.</em></h1>
        <p>A clean starting point for option valuation. Calculate European options with Black–Scholes and track every result.</p>
      </div>
      <div className="hero-chip"><Gauge size={18}/><span>BLACK–SCHOLES<br/><b>PRICING MODEL</b></span></div>
    </section>

    <section className="metrics">
      <div className="metric"><span><Database size={16}/> STORED CALCULATIONS</span><strong>{records.length}</strong><small>Latest 100 records</small></div>
      <div className="metric"><span><Calculator size={16}/> PRICING MODEL</span><strong>BSM</strong><small>European options</small></div>
      <div className="metric"><span><Clock3 size={16}/> ENGINE STATUS</span><strong className="status-text">Ready</strong><small>REST API · MySQL</small></div>
    </section>

    <section className="workspace">
      <div className="panel form-panel">
        <div className="panel-heading"><div><span className="section-kicker">01 / INPUT PARAMETERS</span><h2>Price an option</h2></div><span className="step-icon"><Calculator size={18}/></span></div>
        <form onSubmit={calculate}>
          <label>OPTION TYPE</label><div className="segmented">
            <button type="button" className={form.optionType === 'CALL' ? 'selected' : ''} onClick={() => setForm({...form, optionType:'CALL'})}>Call option</button>
            <button type="button" className={form.optionType === 'PUT' ? 'selected' : ''} onClick={() => setForm({...form, optionType:'PUT'})}>Put option</button>
          </div>
          <div className="field-grid">
            <label>Underlying price (S)<input name="underlyingPrice" type="number" min="0.000001" step="any" value={form.underlyingPrice} onChange={update} required/></label>
            <label>Strike price (K)<input name="strikePrice" type="number" min="0.000001" step="any" value={form.strikePrice} onChange={update} required/></label>
            <label>Risk-free rate<input name="riskFreeRate" type="number" min="0" step="any" value={form.riskFreeRate} onChange={update} required/><small>Decimal · 0.05 = 5%</small></label>
            <label>Volatility (σ)<input name="volatility" type="number" min="0.000001" step="any" value={form.volatility} onChange={update} required/><small>Decimal · 0.20 = 20%</small></label>
            <label className="full-field">Time to maturity (years)<input name="timeToMaturity" type="number" min="0.000001" step="any" value={form.timeToMaturity} onChange={update} required/></label>
          </div>
          <button className="primary-button" disabled={loading}>{loading ? 'Calculating…' : 'Calculate fair value'} <ArrowUpRight size={17}/></button>
        </form>
        {error && <p className="error">{error} — Is the backend and MySQL running?</p>}
      </div>

      <div className="panel result-panel">
        <div className="panel-heading"><div><span className="section-kicker">02 / MODEL OUTPUT</span><h2>Valuation result</h2></div><span className="step-icon"><Activity size={18}/></span></div>
        {result ? <div className="result-content">
          <span className="result-label">THEORETICAL OPTION PRICE</span><strong className="price">{money(result.optionPrice)}</strong>
          <div className="greeks"><div><span>DELTA</span><b>{result.delta.toFixed(6)}</b></div><div><span>GAMMA</span><b>{result.gamma.toFixed(6)}</b></div></div>
          <p className="result-note">Saved to pricing history · #{result.id}</p>
        </div> : <div className="empty-result"><div className="empty-icon"><Calculator size={25}/></div><b>Awaiting calculation</b><span>Enter market parameters and run the model to see the theoretical value and Greeks.</span></div>}
        <div className="assumption"><b>MODEL ASSUMPTIONS</b><p>European exercise · No dividends · Continuous compounding · Constant volatility and risk-free rate.</p></div>
      </div>
    </section>

    <section className="panel history-panel">
      <div className="panel-heading"><div><span className="section-kicker">03 / AUDIT TRAIL</span><h2>Recent calculations</h2></div><button className="refresh" onClick={loadHistory}><RefreshCw size={15}/> Refresh</button></div>
      <div className="table-wrap"><table><thead><tr><th>ID</th><th>TYPE</th><th>UNDERLYING</th><th>STRIKE</th><th>VOLATILITY</th><th>PRICE</th><th>DELTA</th><th>GAMMA</th></tr></thead>
        <tbody>{records.length ? records.map(r => <tr key={r.id}><td>#{r.id}</td><td><span className={'type '+r.optionType.toLowerCase()}>{r.optionType}</span></td><td>{r.underlyingPrice}</td><td>{r.strikePrice}</td><td>{(r.volatility*100).toFixed(1)}%</td><td className="table-price">{money(r.optionPrice)}</td><td>{r.delta.toFixed(4)}</td><td>{r.gamma.toFixed(4)}</td></tr>) : <tr><td colSpan="8" className="no-data">No calculations yet. Your results will appear here.</td></tr>}</tbody>
      </table></div>
    </section>
    <footer><span>PANAMATRIX <b>·</b> EDUCATIONAL PRICING WORKBENCH</span><span>JAVA / SPRING BOOT / REACT / MYSQL</span></footer>
  </main>
}

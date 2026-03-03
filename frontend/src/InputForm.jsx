/**
 * InputForm.jsx
 * The landing form where users enter their house requirements.
 */

import { useState } from 'react'
import axios from 'axios'

const FIELDS = [
    {
        id: 'area',
        label: 'Plot Size',
        placeholder: 'e.g. 1200',
        unit: 'sq ft',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M3 9h18M9 21V9" />
            </svg>
        ),
    },
    {
        id: 'budget',
        label: 'Budget',
        placeholder: 'e.g. 3000000',
        unit: '₹ INR',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
        ),
    },
    {
        id: 'rooms',
        label: 'Bedrooms',
        placeholder: 'e.g. 3',
        unit: 'BHK',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                <path d="M2 9V19h20V9" />
                <path d="M1 9l11-7 11 7" />
                <path d="M2 15h20" />
                <rect x="9" y="15" width="6" height="4" />
            </svg>
        ),
    },
    {
        id: 'floors',
        label: 'Floors',
        placeholder: 'e.g. 1',
        unit: 'level(s)',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                <rect x="3" y="15" width="18" height="6" rx="1" />
                <rect x="5" y="9" width="14" height="6" />
                <rect x="7" y="3" width="10" height="6" />
            </svg>
        ),
    },
]

export default function InputForm({ onResults }) {
    const [values, setValues] = useState({ area: '', budget: '', rooms: '', floors: '' })
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    function handleChange(e) {
        setValues(v => ({ ...v, [e.target.id]: e.target.value }))
        setError('')
    }

    async function handleSubmit(e) {
        e.preventDefault()

        // Basic validation
        for (const f of FIELDS) {
            if (!values[f.id] || isNaN(Number(values[f.id])) || Number(values[f.id]) <= 0) {
                setError(`Please enter a valid value for "${f.label}".`)
                return
            }
        }

        setLoading(true)
        setError('')
        try {
            const res = await axios.post('http://localhost:8000/recommend', {
                area: parseInt(values.area),
                budget: parseInt(values.budget),
                rooms: parseInt(values.rooms),
                floors: parseInt(values.floors),
            })
            onResults(res.data, values)
        } catch (err) {
            if (err.code === 'ERR_NETWORK' || err.message === 'Network Error') {
                setError('Cannot reach the backend. Make sure the FastAPI server is running on port 8000.')
            } else {
                setError(err.response?.data?.detail || 'Something went wrong. Please try again.')
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-grid flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-md">
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4"
                        style={{ background: 'linear-gradient(135deg, rgba(20,184,166,0.3), rgba(99,102,241,0.3))', border: '1px solid rgba(45,212,191,0.3)' }}>
                        <span className="text-3xl">🏠</span>
                    </div>
                    <h1 className="text-3xl font-bold text-white mb-2">
                        AI House Plan <span style={{ background: 'linear-gradient(135deg, #2dd4bf, #6366f1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Recommender</span>
                    </h1>
                    <p className="text-white/50 text-sm">Tell us your requirements — we'll find your perfect plan</p>
                </div>

                {/* Form Card */}
                <form onSubmit={handleSubmit} className="glass-card p-6 flex flex-col gap-5">
                    {FIELDS.map((field) => (
                        <div key={field.id}>
                            <label htmlFor={field.id} className="block text-xs font-semibold text-white/60 uppercase tracking-widest mb-2">
                                {field.label}
                            </label>
                            <div className="relative">
                                {/* Icon */}
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-teal-400/70">
                                    {field.icon}
                                </span>
                                <input
                                    id={field.id}
                                    type="number"
                                    min="1"
                                    className="input-field"
                                    placeholder={field.placeholder}
                                    value={values[field.id]}
                                    onChange={handleChange}
                                />
                                {/* Unit badge */}
                                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-white/30 font-medium select-none">
                                    {field.unit}
                                </span>
                            </div>
                        </div>
                    ))}

                    {/* Error */}
                    {error && (
                        <div className="flex items-start gap-2 text-red-400 text-xs bg-red-400/10 border border-red-400/20 rounded-lg px-3 py-2">
                            <span className="mt-0.5">⚠</span>
                            <span>{error}</span>
                        </div>
                    )}

                    {/* Submit */}
                    <button type="submit" id="submit-btn" className="btn-primary mt-1" disabled={loading}>
                        {loading ? (
                            <span className="flex items-center justify-center gap-3">
                                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                Finding best plans…
                            </span>
                        ) : (
                            <span className="flex items-center justify-center gap-2">
                                Get My Plans
                                <span>→</span>
                            </span>
                        )}
                    </button>
                </form>

                <p className="text-center text-white/20 text-xs mt-4">
                    Matching from 15 pre-designed house plans
                </p>
            </div>
        </div>
    )
}

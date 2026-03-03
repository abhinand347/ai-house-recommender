/**
 * ResultsPage.jsx
 * Displays the top 3 recommended house plans as glassmorphism cards
 * each containing an auto-generated SVG floor plan.
 */

import FloorPlanSVG from './FloorPlanSVG'

function matchPercent(score) {
    // score is 0–1 (lower = better). Convert to % match.
    const pct = Math.max(0, Math.round((1 - score) * 100))
    return pct
}

function matchColor(pct) {
    if (pct >= 90) return { bg: 'rgba(234,179,8,0.15)', color: '#fbbf24', border: 'rgba(234,179,8,0.35)' }
    if (pct >= 75) return { bg: 'rgba(20,184,166,0.12)', color: '#2dd4bf', border: 'rgba(20,184,166,0.3)' }
    return { bg: 'rgba(148,163,184,0.1)', color: '#94a3b8', border: 'rgba(148,163,184,0.2)' }
}

const RANK_LABELS = ['🥇 Best Match', '🥈 2nd Match', '🥉 3rd Match']
const RANK_GLOW = [
    'rgba(234,179,8,0.12)',
    'rgba(148,163,184,0.06)',
    'rgba(148,163,184,0.04)',
]

export default function ResultsPage({ plans, userInput, onReset }) {
    return (
        <div className="min-h-screen bg-grid py-10 px-4">
            {/* Header */}
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-white mb-1">
                    Your Top <span style={{ background: 'linear-gradient(135deg, #2dd4bf, #6366f1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>3 Plans</span>
                </h1>
                <p className="text-white/40 text-sm">
                    Based on {Number(userInput.area).toLocaleString()} sq ft · ₹{Number(userInput.budget).toLocaleString()} · {userInput.rooms} BHK · {userInput.floors} floor(s)
                </p>
            </div>

            {/* Cards Grid */}
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
                {plans.map((plan, i) => {
                    const pct = matchPercent(plan.match_score)
                    const mc = matchColor(pct)

                    return (
                        <div
                            key={plan.id}
                            className="plan-card animate-fade-in-up"
                            style={{
                                animationDelay: `${i * 0.12}s`,
                                opacity: 0,
                                boxShadow: `0 4px 24px ${RANK_GLOW[i]}, 0 0 0 1px rgba(255,255,255,0.05)`,
                            }}
                            id={`plan-card-${i + 1}`}
                        >
                            {/* Rank badge + match */}
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-semibold text-white/50">{RANK_LABELS[i]}</span>
                                <span
                                    className="text-xs font-bold px-2.5 py-1 rounded-full"
                                    style={{ background: mc.bg, color: mc.color, border: `1px solid ${mc.border}` }}
                                >
                                    {pct}% match
                                </span>
                            </div>

                            {/* SVG Floor Plan */}
                            <div className="rounded-xl overflow-hidden border border-white/8" style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
                                <FloorPlanSVG roomList={plan.room_list} />
                            </div>

                            {/* Plan Name */}
                            <div>
                                <h2 className="text-base font-bold text-white leading-snug">{plan.name}</h2>
                                <span className="badge-price mt-1">{plan.price_range}</span>
                            </div>

                            {/* Stats */}
                            <div className="flex flex-wrap gap-2">
                                <div className="stat-pill">
                                    <svg className="w-3.5 h-3.5 text-teal-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                                        <rect x="3" y="3" width="18" height="18" rx="2" />
                                        <path d="M3 9h18M9 21V9" />
                                    </svg>
                                    {plan.area_sqft.toLocaleString()} sq ft
                                </div>
                                <div className="stat-pill">
                                    <svg className="w-3.5 h-3.5 text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                                        <path d="M2 9V19h20V9" /><path d="M1 9l11-7 11 7" />
                                    </svg>
                                    {plan.rooms} BHK
                                </div>
                                <div className="stat-pill">
                                    <svg className="w-3.5 h-3.5 text-orange-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                                        <rect x="3" y="15" width="18" height="6" rx="1" />
                                        <rect x="5" y="9" width="14" height="6" />
                                        <rect x="7" y="3" width="10" height="6" />
                                    </svg>
                                    {plan.floors} floor{plan.floors > 1 ? 's' : ''}
                                </div>
                                <div className="stat-pill capitalize">
                                    ✦ {plan.style}
                                </div>
                            </div>

                            {/* Room list */}
                            <div>
                                <p className="text-[10px] text-white/30 uppercase tracking-wider mb-1.5 font-semibold">Rooms</p>
                                <div className="flex flex-wrap gap-1">
                                    {plan.room_list.map((room, j) => (
                                        <span key={j} className="text-[10px] bg-white/5 border border-white/8 rounded px-2 py-0.5 text-white/50">
                                            {room}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Description */}
                            <p className="text-xs text-white/40 leading-relaxed border-t border-white/5 pt-3">
                                {plan.description}
                            </p>
                        </div>
                    )
                })}
            </div>

            {/* Search Again */}
            <div className="text-center mt-10">
                <button
                    id="search-again-btn"
                    onClick={onReset}
                    className="btn-secondary"
                >
                    ← Search Again
                </button>
            </div>
        </div>
    )
}

/**
 * FloorPlanSVG.jsx
 * Generates an architectural 2D top-view floor plan from a room list.
 * Blueprint style: thick outer walls, partition walls, door arcs, window ticks,
 * zoned layout (bedrooms top, public rooms bottom), north compass.
 */

// ─── Constants ────────────────────────────────────────────────────────────────
const W = 320
const H = 220
const PAD = 12           // margin from SVG edge to outer wall
const OUTER = 5          // outer wall stroke width
const INNER = 2          // inner partition wall stroke width
const DOOR_W = 20        // door opening width
const BG = '#070c18'

// ─── Room Visual Config ───────────────────────────────────────────────────────
const ROOM_CFG = {
    'Living Room': { fill: '#0b2e2b', accent: '#2dd4bf', short: 'Living Room', zone: 'public', weight: 2.2 },
    'Dining Room': { fill: '#2a1800', accent: '#fb923c', short: 'Dining', zone: 'public', weight: 1.2 },
    'Kitchen': { fill: '#2a1500', accent: '#f97316', short: 'Kitchen', zone: 'public', weight: 1.1 },
    'Master Bedroom': { fill: '#180d3a', accent: '#a78bfa', short: 'Master Bed', zone: 'private', weight: 1.4 },
    'Bedroom 2': { fill: '#12104a', accent: '#818cf8', short: 'Bedroom 2', zone: 'private', weight: 1.1 },
    'Bedroom 3': { fill: '#0e0c40', accent: '#6366f1', short: 'Bedroom 3', zone: 'private', weight: 1.1 },
    'Bedroom 4': { fill: '#0a0836', accent: '#4f46e5', short: 'Bedroom 4', zone: 'private', weight: 1.0 },
    'Bedroom 5': { fill: '#08062c', accent: '#4338ca', short: 'Bedroom 5', zone: 'private', weight: 1.0 },
    'Guest Room': { fill: '#0d1834', accent: '#93c5fd', short: 'Guest Room', zone: 'private', weight: 1.0 },
    'Bathroom': { fill: '#051c30', accent: '#38bdf8', short: 'Bathroom', zone: 'wet', weight: 0.7 },
    'Bathroom 2': { fill: '#041625', accent: '#0ea5e9', short: 'Bath 2', zone: 'wet', weight: 0.7 },
    'Study Room': { fill: '#0a2010', accent: '#4ade80', short: 'Study', zone: 'utility', weight: 0.9 },
    'Storeroom': { fill: '#181208', accent: '#d4a26a', short: 'Store', zone: 'utility', weight: 0.65 },
    'Pooja Room': { fill: '#200a0a', accent: '#f87171', short: 'Pooja', zone: 'utility', weight: 0.65 },
    'Garage': { fill: '#101010', accent: '#9ca3af', short: 'Garage', zone: 'utility', weight: 1.5 },
    'Terrace': { fill: '#0a1a0e', accent: '#86efac', short: 'Terrace', zone: 'utility', weight: 1.5 },
    'Balcony': { fill: '#081410', accent: '#6ee7b7', short: 'Balcony', zone: 'utility', weight: 0.8 },
    'Open Deck': { fill: '#090f08', accent: '#a3e635', short: 'Open Deck', zone: 'utility', weight: 1.0 },
    'Barn/Storage': { fill: '#131008', accent: '#ca8a04', short: 'Barn/Store', zone: 'utility', weight: 1.0 },
    'Verandah': { fill: '#081a0a', accent: '#86efac', short: 'Verandah', zone: 'utility', weight: 1.0 },
}

const DEFAULT_CFG = { fill: '#111', accent: '#6b7280', short: 'Room', zone: 'utility', weight: 1 }

function cfg(name) { return ROOM_CFG[name] || { ...DEFAULT_CFG, short: name } }

// ─── Layout Builder ───────────────────────────────────────────────────────────
/**
 * Splits rooms into top (private/wet) and bottom (public/utility) zones,
 * then distributes them proportionally across the available width.
 */
function buildRooms(roomList) {
    const innerW = W - PAD * 2
    const innerH = H - PAD * 2

    const privateRooms = roomList.filter(r => ['private', 'wet'].includes(cfg(r).zone))
    const publicRooms = roomList.filter(r => ['public', 'utility'].includes(cfg(r).zone))

    // If all rooms are one type, show them all in one zone
    const hasPrivate = privateRooms.length > 0
    const hasPublic = publicRooms.length > 0

    // Zone height split
    let topH, botH
    if (hasPrivate && hasPublic) {
        topH = Math.round(innerH * 0.48)
        botH = innerH - topH
    } else {
        topH = 0
        botH = innerH
    }

    const result = []

    function placeStrip(rooms, y0, stripH, doorSide) {
        if (rooms.length === 0) return
        const totalWeight = rooms.reduce((s, r) => s + cfg(r).weight, 0)
        let x = PAD
        for (const room of rooms) {
            const rw = (cfg(room).weight / totalWeight) * innerW
            result.push({ room, x, y: y0, w: rw, h: stripH, doorSide })
            x += rw
        }
    }

    placeStrip(privateRooms, PAD, topH, 'bottom')
    placeStrip(publicRooms, PAD + topH, botH, 'top')

    return result
}

// ─── Sub-components ───────────────────────────────────────────────────────────

/** A door: gap in the wall + quarter-circle swing arc */
function Door({ x, y, w, h, side }) {
    const mid = x + w / 2
    const dw = Math.min(DOOR_W, w * 0.45)
    const dx = mid - dw / 2

    if (side === 'bottom') {
        const dy = y + h
        return (
            <g>
                {/* Clear gap */}
                <line x1={dx} y1={dy} x2={dx + dw} y2={dy} stroke={BG} strokeWidth={INNER + 1} />
                {/* Door panel */}
                <line x1={dx} y1={dy} x2={dx} y2={dy - dw} stroke="rgba(255,255,255,0.55)" strokeWidth={0.9} />
                {/* Swing arc */}
                <path
                    d={`M ${dx} ${dy} A ${dw} ${dw} 0 0 0 ${dx + dw} ${dy}`}
                    fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.3)"
                    strokeWidth={0.7} strokeDasharray="2 1.5"
                />
            </g>
        )
    } else {
        const dy = y
        return (
            <g>
                <line x1={dx} y1={dy} x2={dx + dw} y2={dy} stroke={BG} strokeWidth={INNER + 1} />
                <line x1={dx} y1={dy} x2={dx} y2={dy + dw} stroke="rgba(255,255,255,0.55)" strokeWidth={0.9} />
                <path
                    d={`M ${dx} ${dy} A ${dw} ${dw} 0 0 1 ${dx + dw} ${dy}`}
                    fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.3)"
                    strokeWidth={0.7} strokeDasharray="2 1.5"
                />
            </g>
        )
    }
}

/** Window tick marks on an outer wall edge */
function Window({ x, y, w, edge }) {
    const ww = Math.min(30, w * 0.35)
    const cx = x + w * 0.25
    const accent = 'rgba(255,255,255,0.5)'

    if (edge === 'top') {
        return (
            <g>
                <line x1={cx} y1={y} x2={cx + ww} y2={y} stroke={accent} strokeWidth={2.5} />
                {[0, ww / 3, (2 * ww) / 3].map((o, i) => (
                    <line key={i} x1={cx + o} y1={y - 3} x2={cx + o} y2={y + 1} stroke={accent} strokeWidth={1} />
                ))}
            </g>
        )
    }
    return (
        <g>
            <line x1={cx} y1={y + 2} x2={cx + ww} y2={y + 2} stroke={accent} strokeWidth={2.5} />
            {[0, ww / 3, (2 * ww) / 3].map((o, i) => (
                <line key={i} x1={cx + o} y1={y} x2={cx + o} y2={y + 5} stroke={accent} strokeWidth={1} />
            ))}
        </g>
    )
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function FloorPlanSVG({ roomList = [] }) {
    if (!roomList || roomList.length === 0) return null

    const rooms = buildRooms(roomList)

    return (
        <svg
            viewBox={`0 0 ${W} ${H}`}
            width="100%"
            aria-label="2D floor plan"
            style={{ display: 'block', background: BG, borderRadius: 10 }}
        >
            {/* ── Background grid (subtle blueprint) ── */}
            <defs>
                <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(255,255,255,0.025)" strokeWidth="0.5" />
                </pattern>
            </defs>
            <rect width={W} height={H} fill="url(#grid)" />

            {/* ── Room fills ── */}
            {rooms.map((r, i) => (
                <rect
                    key={`fill-${i}`}
                    x={r.x} y={r.y} width={r.w} height={r.h}
                    fill={cfg(r.room).fill}
                />
            ))}

            {/* ── Outer wall (drawn after fills so it sits on top) ── */}
            <rect
                x={PAD} y={PAD}
                width={W - PAD * 2} height={H - PAD * 2}
                fill="none"
                stroke="rgba(255,255,255,0.75)"
                strokeWidth={OUTER}
                rx={1}
            />

            {/* ── Inner partition walls ── */}
            {rooms.map((r, i) => (
                <rect
                    key={`wall-${i}`}
                    x={r.x} y={r.y} width={r.w} height={r.h}
                    fill="none"
                    stroke="rgba(255,255,255,0.28)"
                    strokeWidth={INNER}
                />
            ))}

            {/* ── Windows on top outer-wall rooms ── */}
            {rooms
                .filter(r => r.y === PAD && r.w > 40)
                .map((r, i) => (
                    <Window key={`win-${i}`} x={r.x} y={r.y} w={r.w} edge="top" />
                ))}

            {/* ── Windows on bottom outer-wall rooms ── */}
            {rooms
                .filter(r => Math.abs(r.y + r.h - (H - PAD)) < 2 && r.w > 40)
                .map((r, i) => (
                    <Window key={`winb-${i}`} x={r.x} y={r.y + r.h} w={r.w} edge="bottom" />
                ))}

            {/* ── Doors ── */}
            {rooms.map((r, i) => {
                const c = cfg(r.room)
                // Don't put swinging doors on tiny rooms or bathrooms (sliding implied)
                if (r.w < 30 || c.zone === 'wet') return null
                return <Door key={`door-${i}`} x={r.x} y={r.y} w={r.w} h={r.h} side={r.doorSide} />
            })}

            {/* ── Room labels ── */}
            {rooms.map((r, i) => {
                const c = cfg(r.room)
                const fontSize = r.w < 55 ? 6.5 : r.w < 90 ? 7.5 : 8.5
                const label = c.short.length > 11 ? c.short.slice(0, 10) + '…' : c.short

                return (
                    <g key={`label-${i}`}>
                        {/* Room name */}
                        <text
                            x={r.x + r.w / 2} y={r.y + r.h / 2 - 5}
                            textAnchor="middle" dominantBaseline="middle"
                            fill={c.accent} fontSize={fontSize}
                            fontFamily="Inter, sans-serif" fontWeight="700"
                            letterSpacing="0.2"
                        >
                            {label}
                        </text>
                        {/* Subtle dimension hint */}
                        <text
                            x={r.x + r.w / 2} y={r.y + r.h / 2 + 7}
                            textAnchor="middle" dominantBaseline="middle"
                            fill="rgba(255,255,255,0.18)" fontSize={5.5}
                            fontFamily="Inter, sans-serif"
                        >
                            {Math.round(r.w * 0.28)}′ × {Math.round(r.h * 0.28)}′
                        </text>
                    </g>
                )
            })}

            {/* ── North Compass ── */}
            <g transform={`translate(${W - PAD - 14}, ${PAD + 14})`}>
                <circle cx={0} cy={0} r={9} fill="rgba(0,0,0,0.6)" stroke="rgba(255,255,255,0.15)" strokeWidth={0.8} />
                {/* Arrow up = North */}
                <polygon points="0,-7 2,1 0,-2 -2,1" fill="#2dd4bf" />
                <polygon points="0,7 2,-1 0,2 -2,-1" fill="rgba(255,255,255,0.2)" />
                <text x={0} y={0} textAnchor="middle" dominantBaseline="middle"
                    fill="rgba(255,255,255,0.5)" fontSize={4.5} fontWeight="700"
                    fontFamily="Inter, sans-serif">N</text>
            </g>

            {/* ── Scale bar ── */}
            <g transform={`translate(${PAD + 4}, ${H - PAD - 8})`}>
                <line x1={0} y1={0} x2={24} y2={0} stroke="rgba(255,255,255,0.3)" strokeWidth={1} />
                <line x1={0} y1={-3} x2={0} y2={3} stroke="rgba(255,255,255,0.3)" strokeWidth={1} />
                <line x1={24} y1={-3} x2={24} y2={3} stroke="rgba(255,255,255,0.3)" strokeWidth={1} />
                <text x={12} y={-5} textAnchor="middle" fill="rgba(255,255,255,0.25)"
                    fontSize={4.5} fontFamily="Inter, sans-serif">10 ft</text>
            </g>

            {/* ── "Top View" label ── */}
            <text
                x={W / 2} y={H - 4}
                textAnchor="middle" fill="rgba(255,255,255,0.12)"
                fontSize={5} fontFamily="Inter, sans-serif" fontStyle="italic"
            >
                FLOOR PLAN — TOP VIEW
            </text>
        </svg>
    )
}

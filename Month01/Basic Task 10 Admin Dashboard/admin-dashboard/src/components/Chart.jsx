import React from 'react'
import '../styles/chart.css'


// Simple SVG bar/line combo chart to avoid external libs
export default function Chart({ data = [] }) {
const max = Math.max(...data.map(d => d.value), 1)
const width = 600
const height = 180
const padding = 20


return (
<svg viewBox={`0 0 ${width} ${height}`} className="chart-svg" role="img" aria-label="Simple sales chart">
{/* Bars */}
{data.map((d, i) => {
const barWidth = (width - padding * 2) / data.length - 12
const x = padding + i * (barWidth + 12)
const h = (d.value / max) * (height - padding * 2)
const y = height - padding - h
return <rect key={d.label} x={x} y={y} width={barWidth} height={h} rx="4" />
})}


{/* Line */}
<polyline
fill="none"
stroke="currentColor"
strokeWidth="2"
points={data
.map((d, i) => {
const barWidth = (width - padding * 2) / data.length - 12
const x = padding + i * (barWidth + 12) + barWidth / 2
const y = height - padding - (d.value / max) * (height - padding * 2)
return `${x},${y}`
})
.join(' ')}
/>


{/* X labels */}
{data.map((d, i) => {
const barWidth = (width - padding * 2) / data.length - 12
const x = padding + i * (barWidth + 12) + barWidth / 2
const y = height - padding + 14
return (
<text key={d.label} x={x} y={y} fontSize="10" textAnchor="middle">{d.label}</text>
)
})}
</svg>
)
}
import React from 'react'
import '../styles/card.css'


export default function Card({ title, value }) {
return (
<div className="card" role="region" aria-label={title}>
<div className="card-body">
<p className="card-title">{title}</p>
<p className="card-value">{value}</p>
</div>
</div>
)
}
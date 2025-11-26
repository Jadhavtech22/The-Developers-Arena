import React from 'react'
import ThemeToggle from './ThemeToggle'
import '../styles/navbar.css'


export default function Navbar({ onNavigate }) {
return (
<div className="navbar" role="navigation" aria-label="Top bar">
<div className="nav-left">
<button className="hamburger" aria-label="Toggle menu" onClick={() => onNavigate('dashboard')}>
☰
</button>
<div className="search">
<label htmlFor="search-input" className="sr-only">Search</label>
<input id="search-input" placeholder="Search..." />
</div>
</div>


<div className="nav-right">
<ThemeToggle />
<div className="avatar" aria-hidden="true">AJ</div>
</div>
</div>
)
}
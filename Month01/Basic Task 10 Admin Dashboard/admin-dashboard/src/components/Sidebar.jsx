import React from 'react'
import '../styles/sidebar.css'


export default function Sidebar({ onNavigate, currentPage }) {
return (
<nav className="sidebar" aria-label="Main navigation">
<div className="brand">
<img src="/logo192.png" alt="Logo" className="brand-logo" />
<span className="brand-text">JadhavTech</span>
</div>


<ul className="menu-list">
<li>
<button
className={currentPage === 'dashboard' ? 'active' : ''}
onClick={() => onNavigate('dashboard')}
aria-current={currentPage === 'dashboard' ? 'page' : undefined}
>
Dashboard
</button>
</li>
<li>
<button
className={currentPage === 'settings' ? 'active' : ''}
onClick={() => onNavigate('settings')}
aria-current={currentPage === 'settings' ? 'page' : undefined}
>
Settings
</button>
</li>
</ul>


<div className="sidebar-footer">
<small>© {new Date().getFullYear()} JadhavTech</small>
</div>
</nav>
)
}
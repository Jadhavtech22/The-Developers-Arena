import React from 'react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import ThemeToggle from '../components/ThemeToggle'


import '../styles/layout.css'


export default function MainLayout({ children, onNavigate, currentPage }) {
return (
<div className="app-grid">
<aside className="sidebar-area">
<Sidebar onNavigate={onNavigate} currentPage={currentPage} />
</aside>


<header className="navbar-area">
<Navbar onNavigate={onNavigate} />
</header>


<main className="content-area" id="main-content">
<div className="content-inner">{children}</div>
<div className="theme-toggle-mobile">
<ThemeToggle />
</div>
</main>
</div>
)
}
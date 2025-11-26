import React from 'react'
import MainLayout from './layout/MainLayout'
import Dashboard from './pages/Dashboard'
import Settings from './pages/Settings'


// Very small router replacement (no react-router) — switch pages by state
export default function App() {
const [page, setPage] = React.useState('dashboard')


return (
<MainLayout onNavigate={setPage} currentPage={page}>
{page === 'dashboard' && <Dashboard />}
{page === 'settings' && <Settings />}
</MainLayout>
)
}
import React from 'react'
import '../styles/theme.css'


export default function ThemeToggle() {
const [theme, setTheme] = React.useState(() => localStorage.getItem('theme') || 'light')


React.useEffect(() => {
document.documentElement.setAttribute('data-theme', theme)
localStorage.setItem('theme', theme)
}, [theme])


return (
<button
className="theme-toggle"
onClick={() => setTheme(t => (t === 'light' ? 'dark' : 'light'))}
aria-label="Toggle theme"
>
{theme === 'light' ? '🌞' : '🌙'}
</button>
)
}
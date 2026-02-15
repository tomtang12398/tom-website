import { NavLink } from 'react-router-dom'
import './Sidebar.css'

const navItems = [
    { path: '/', label: 'Home', icon: '🏠' },
    { path: '/quant-projects', label: 'Quant Projects', icon: '📊' },
    { path: '/macro-views', label: 'Macro Views', icon: '🌍' },
    { path: '/technical-analysis', label: 'Technical Analysis', icon: '📈' },
    { path: '/book-research', label: 'Book / Research', icon: '📚' },
]

export default function Sidebar({ darkMode, onToggleDark, isOpen, onClose }) {
    return (
        <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
            <button className="sidebar__close" onClick={onClose} aria-label="Close menu">✕</button>

            {/* Profile */}
            <div className="sidebar__profile">
                <div className="sidebar__avatar">
                    <span className="sidebar__avatar-text">TT</span>
                </div>
                <h2 className="sidebar__name">Tom Tang</h2>
                <p className="sidebar__tagline">Quant Finance · Toronto</p>
                <p className="sidebar__sub-tagline">Creator & Content Sharer</p>
            </div>

            {/* Social Links */}
            <div className="sidebar__socials">
                <a href="mailto:tom.tang@mail.utoronto.ca" className="sidebar__social-link" title="Email" aria-label="Email">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 7l-10 7L2 7" /></svg>
                </a>
                <a href="https://linkedin.com/in/tom-tang" target="_blank" rel="noopener noreferrer" className="sidebar__social-link" title="LinkedIn" aria-label="LinkedIn">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
                </a>
                <a href="https://github.com/tomtang12398" target="_blank" rel="noopener noreferrer" className="sidebar__social-link" title="GitHub" aria-label="GitHub">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" /></svg>
                </a>
            </div>

            {/* Navigation */}
            <nav className="sidebar__nav">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === '/'}
                        className={({ isActive }) =>
                            `sidebar__nav-link ${isActive ? 'sidebar__nav-link--active' : ''}`
                        }
                    >
                        <span className="sidebar__nav-icon">{item.icon}</span>
                        {item.label}
                    </NavLink>
                ))}
            </nav>

            {/* Dark Mode Toggle */}
            <div className="sidebar__footer">
                <button className="sidebar__dark-toggle" onClick={onToggleDark}>
                    <span className="sidebar__dark-icon">{darkMode ? '☀️' : '🌙'}</span>
                    <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
                </button>
            </div>
        </aside>
    )
}

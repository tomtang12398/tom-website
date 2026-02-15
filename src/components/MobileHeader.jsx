import './MobileHeader.css'

export default function MobileHeader({ onMenuClick }) {
    return (
        <header className="mobile-header">
            <button className="mobile-header__menu" onClick={onMenuClick} aria-label="Open menu">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
            </button>
            <span className="mobile-header__title">Tom Tang</span>
            <div className="mobile-header__spacer" />
        </header>
    )
}

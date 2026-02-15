import './RightPanel.css'

const categories = [
    'Quantitative Research',
    'Capital Markets',
    'Risk Management',
    'Data Science',
    'Financial Modeling',
    'Time Series',
    'Machine Learning',
]

const tickers = [
    { symbol: 'SPXUSD', label: 'S&P 500', price: '6,829.7', change: '−13.5', pct: '−0.20%', color: 'red', icon: '500' },
    { symbol: 'NDX', label: 'Nasdaq 100', price: '—', change: '', pct: '', color: 'red', icon: 'N' },
    { symbol: 'USDCAD', label: 'USD/CAD', price: '1.36000', change: '−0.00148', pct: '−0.11%', color: 'red', icon: '$' },
    { symbol: 'US10Y', label: 'US 10Y Yield', price: '4.0520', change: '−0.0504', pct: '−1.23%', color: 'red', icon: '📉' },
    { symbol: 'XAUUSD', label: 'Gold', price: '5,042.74', change: '+120.66', pct: '+2.45%', color: 'green', icon: '🪙' },
]

export default function RightPanel() {
    return (
        <aside className="right-panel">
            {/* Categories */}
            <div className="right-panel__section">
                <h3 className="section-title">
                    <span className="section-icon">#</span> Categories
                </h3>
                <div className="right-panel__tags">
                    {categories.map((cat) => (
                        <span key={cat} className="tag">{cat}</span>
                    ))}
                </div>
            </div>

            {/* Market Tickers */}
            <div className="right-panel__section">
                <h3 className="section-title">Market Tickers</h3>
                <div className="right-panel__tickers">
                    {tickers.map((t) => (
                        <div key={t.symbol} className="ticker">
                            <div className="ticker__left">
                                <span className="ticker__icon">{t.icon}</span>
                                <div>
                                    <div className="ticker__symbol">{t.symbol}</div>
                                    <div className="ticker__label">{t.label}</div>
                                </div>
                            </div>
                            <div className="ticker__right">
                                <div className="ticker__price">{t.price}</div>
                                {t.change && (
                                    <div className={`ticker__change ticker__change--${t.color}`}>
                                        {t.change} {t.pct}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </aside>
    )
}

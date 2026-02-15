import PostCard from '../components/PostCard'
import './PageCommon.css'

const taArticles = [
    {
        title: 'Momentum-Based Trading Signals: Optimizing Window Lengths',
        tags: ['Technical Analysis', 'Machine Learning'],
        description: 'Exploring how different momentum window lengths affect signal quality in equity markets. Comparing SMA crossover strategies with optimized rolling windows using walk-forward analysis.',
        date: '2024',
        chartEmoji: '📈',
    },
    {
        title: 'CUSUM & SADF for Market Regime Detection',
        tags: ['Technical Analysis', 'Quantitative Research'],
        description: 'Applying CUSUM (Cumulative Sum) and SADF (Supremum Augmented Dickey-Fuller) tests for detecting structural breaks and bubble regimes in financial time series.',
        date: '2024',
        chartEmoji: '🔍',
    },
    {
        title: 'Mean Reversion vs. Momentum: A Framework for Strategy Selection',
        tags: ['Technical Analysis', 'Risk Management'],
        description: 'A practical framework for determining whether mean reversion or momentum strategies are more appropriate given current market microstructure and volatility conditions.',
        date: '2024',
        chartEmoji: '⚡',
    },
]

export default function TechnicalAnalysis() {
    return (
        <div className="page">
            <div className="page__header animate-in">
                <h1 className="page__title">Technical Analysis</h1>
                <p className="page__subtitle">
                    Quantitative approaches to technical analysis — combining statistical tests with
                    traditional charting methods for data-driven trading insights.
                </p>
            </div>
            <div className="page__posts">
                {taArticles.map((article, i) => (
                    <div key={article.title} className="animate-in" style={{ animationDelay: `${i * 0.08}s` }}>
                        <PostCard {...article} />
                    </div>
                ))}
            </div>
        </div>
    )
}

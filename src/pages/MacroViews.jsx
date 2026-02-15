import PostCard from '../components/PostCard'
import './PageCommon.css'

const macroArticles = [
    {
        title: 'Canadian Real Estate Crisis: Trudeau\'s Housing Accelerator Fund',
        tags: ['Macro Analysis', 'Policy'],
        description: 'An examination of the $4-billion Housing Accelerator Fund and its effectiveness in addressing Canada\'s housing crisis. Contrasts supply-side measures against demand pressures from rising interest and mortgage rates, using data from TRREB and national rent reports.',
        date: '2023',
        chartEmoji: '🏘️',
    },
    {
        title: 'Interest Rate Regime Shift: LIBOR to SOFR Transition',
        tags: ['Capital Markets', 'Macro Analysis'],
        description: 'Analysis of the risk implications of transitioning from LIBOR to alternative reference rates (SOFR/CORRA), including impact on existing hedging portfolios and pricing models across Canadian banks.',
        date: '2023',
        chartEmoji: '📐',
    },
    {
        title: 'Bank of Canada Rate Path & Treasury Strategy',
        tags: ['Macro Analysis', 'Risk Management'],
        description: 'Insights from modeling cash and liquidity asset distribution for RBC Treasury — how the BoC rate path influences internal fund transfer pricing and desk allocation strategies.',
        date: 'Q1 2025',
        chartEmoji: '🇨🇦',
    },
]

export default function MacroViews() {
    return (
        <div className="page">
            <div className="page__header animate-in">
                <h1 className="page__title">Macro Views</h1>
                <p className="page__subtitle">
                    Macro-economic commentary, policy analysis, and market structure insights — with a focus on
                    Canadian markets and global rate dynamics.
                </p>
            </div>
            <div className="page__posts">
                {macroArticles.map((article, i) => (
                    <div key={article.title} className="animate-in" style={{ animationDelay: `${i * 0.08}s` }}>
                        <PostCard {...article} />
                    </div>
                ))}
            </div>
        </div>
    )
}

import PostCard from '../components/PostCard'
import './PageCommon.css'

const bookResearchItems = [
    {
        title: 'Humanoid Robots and Tesla\'s Optimus: Equity Research Report',
        tags: ['Equity Research', 'Technology'],
        description: 'An equity research report on the robotics sector with a focus on humanoid robots. Explores key industry trends, application scenarios, and the drivers behind the venture capital surge. Provides an in-depth analysis of Tesla\'s Optimus — technological positioning, competitive landscape, and investment implications.',
        date: '2024',
        chartEmoji: '🤖',
    },
    {
        title: 'Advances in Financial Machine Learning — Marcos López de Prado',
        tags: ['Book Review', 'Machine Learning'],
        description: 'Key takeaways from López de Prado\'s seminal work on applying ML to finance. Covers triple barrier labeling, meta-labeling, feature importance via MDA/MDI, and proper backtesting techniques to avoid overfitting.',
        date: '2024',
        chartEmoji: '📖',
    },
    {
        title: 'Options, Futures, and Other Derivatives — John Hull',
        tags: ['Book Review', 'Pricing Theory'],
        description: 'Notes and insights from Hull\'s classic text on derivatives pricing. Focus on Black-Scholes framework, Greeks management, and practical applications of hedging strategies in fixed income and equity markets.',
        date: '2024',
        chartEmoji: '📕',
    },
    {
        title: 'Stochastic Calculus for Finance — Steven Shreve',
        tags: ['Book Review', 'Stochastic Processes'],
        description: 'Study notes on the two-volume series covering discrete and continuous-time models. Key focus on Brownian motion, Itô\'s lemma, risk-neutral pricing, and martingale methods.',
        date: '2025',
        chartEmoji: '📘',
    },
]

export default function BookResearch() {
    return (
        <div className="page">
            <div className="page__header animate-in">
                <h1 className="page__title">Book / Research Paper</h1>
                <p className="page__subtitle">
                    Equity research reports, book reviews, and paper summaries — curating and sharing knowledge
                    from quantitative finance literature.
                </p>
            </div>
            <div className="page__posts">
                {bookResearchItems.map((item, i) => (
                    <div key={item.title} className="animate-in" style={{ animationDelay: `${i * 0.08}s` }}>
                        <PostCard {...item} />
                    </div>
                ))}
            </div>
        </div>
    )
}

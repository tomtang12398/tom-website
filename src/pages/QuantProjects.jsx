import PostCard from '../components/PostCard'
import './PageCommon.css'

const projects = [
    {
        title: 'Credit Risk Modelling: Multivariate Gaussian vs. Gaussian Copula',
        tags: ['Risk Management', 'Financial Modeling'],
        description: 'A comparison of two methods for modeling correlated credit risk in a portfolio of BBB-rated bonds. Using Monte Carlo simulations to estimate portfolio risk metrics.',
        date: 'Jan 2024',
        chartEmoji: '📊',
    },
    {
        title: 'Bitcoin Time Series Analysis: ARIMA & ARMA Forecasting',
        tags: ['Quantitative Research', 'Time Series'],
        description: 'Forecasting Bitcoin prices using ARIMA and ARMA models. Tested stationarity (ADF/KPSS), analyzed ACF/PACF plots, selected models via AIC/BIC, and validated with residual diagnostics. Built with Python, pandas, statsmodels, and matplotlib.',
        date: '2024',
        chartEmoji: '₿',
    },
    {
        title: 'Spread Attribution Tool — Bond Credit Spread Analysis',
        tags: ['Capital Markets', 'Quantitative Research'],
        description: 'Maintained and enhanced a Python/C-based Spread Attribution tool at RBC Capital Markets to decompose bond credit spreads, enabling traders to estimate daily PnL with precision.',
        date: 'Q1 2025',
        chartEmoji: '📉',
    },
    {
        title: 'Treasury PnL Decomposition Model',
        tags: ['Financial Modeling', 'Data Science'],
        description: 'Designed a Python-based model to source all treasury desk products, estimate PnL decomposition by business sector, and generate daily internal fund transfer rate reports for RBC management.',
        date: 'Q1 2025',
        chartEmoji: '🏦',
    },
    {
        title: 'Covered Bond Pricing Model',
        tags: ['Risk Management', 'Financial Modeling'],
        description: 'Built a pricing model for Covered Bonds at CIBC using Python, leveraging mortgage database data to assess repayment risk and default amounts under rising interest rate scenarios.',
        date: '2023',
        chartEmoji: '🏠',
    },
    {
        title: 'Hedging Effectiveness Analysis — Interest Rate Scenarios',
        tags: ['Capital Markets', 'Risk Management'],
        description: 'Developed PowerBI visualizations of four possible future interest rate scenarios at CIBC. Operated prospective testing to assess hedging effectiveness of existing portfolios.',
        date: '2023',
        chartEmoji: '🛡️',
    },
    {
        title: 'LIBOR Cessation — Risk Exposure Recalculation',
        tags: ['Capital Markets', 'Risk Management'],
        description: 'Utilized VBA to recalculate risk exposure of trader\'s books following official LIBOR cessation. Collaborated with hedging teams to adjust strategies for individual portfolios.',
        date: '2023',
        chartEmoji: '⚖️',
    },
    {
        title: 'Counterparty Billing Optimization',
        tags: ['Data Science', 'Financial Modeling'],
        description: 'Constructed Python and VBA code at HOOPP to perform interest billing analysis for over 40 counterparties, identifying optimization opportunities for cost reduction.',
        date: '2024',
        chartEmoji: '💰',
    },
]

export default function QuantProjects() {
    return (
        <div className="page">
            <div className="page__header animate-in">
                <h1 className="page__title">Quant Projects</h1>
                <p className="page__subtitle">
                    Quantitative models, risk analytics, and data-driven financial tools — from pricing
                    to PnL decomposition.
                </p>
            </div>
            <div className="page__posts">
                {projects.map((project, i) => (
                    <div key={project.title} className="animate-in" style={{ animationDelay: `${i * 0.08}s` }}>
                        <PostCard {...project} />
                    </div>
                ))}
            </div>
        </div>
    )
}

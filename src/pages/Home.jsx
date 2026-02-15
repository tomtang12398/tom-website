import PostCard from '../components/PostCard'
import './Home.css'

const skills = [
    'Python', 'C/C++', 'VBA/Excel', 'Bloomberg', 'SQL', 'R',
    'Fundamental Analysis', 'Technical Analysis', 'Machine Learning',
]

const experience = [
    {
        company: 'RBC Capital Markets',
        role: 'Quantitative Analyst',
        period: 'Jan 2025 – Apr 2025',
        location: 'Toronto',
        highlights: [
            'Developed hedging and forecasting models for treasury trading desk',
            'Designed Python-based PnL decomposition model across business sectors',
            'Maintained Spread Attribution tool for bond credit spread analysis',
        ],
    },
    {
        company: 'HOOPP',
        role: 'Intern Analyst',
        period: 'May 2024 – Aug 2024',
        location: 'Toronto',
        highlights: [
            'Monitored daily margin requirements and managed collateral exchange',
            'Built Python/VBA billing analysis for 40+ counterparties',
        ],
    },
    {
        company: 'CIBC Capital Markets',
        role: 'Business Analyst',
        period: 'Jan 2023 – Apr 2023',
        location: 'Toronto',
        highlights: [
            'Built Covered Bond Pricing Model using Python on mortgage database',
            'Visualized interest rate scenarios with PowerBI for hedging effectiveness',
        ],
    },
    {
        company: 'Ernst & Young (EY)',
        role: 'Staff Accountant',
        period: 'Jan 2023 – Apr 2023',
        location: 'Toronto',
        highlights: [
            'Audited 8 clients across asset management, technology, and real estate',
            'Spearheaded risk assessments and variance analysis',
        ],
    },
]

const featuredPosts = [
    {
        title: 'Credit Risk Modelling: Multivariate Gaussian vs. Gaussian Copula',
        tags: ['Risk Management', 'Financial Modeling'],
        description: 'A comparison of two methods for modeling correlated credit risk in a portfolio of BBB-rated bonds. Using Monte Carlo simulations to estimate portfolio risk metrics.',
        date: 'Jan 06, 2024',
        chartEmoji: '📊',
        link: '/quant-projects',
    },
    {
        title: 'Bitcoin Time Series Analysis: ARIMA & ARMA Forecasting',
        tags: ['Quantitative Research', 'Data Science'],
        description: 'Forecasting Bitcoin prices using time series methods including stationarity testing, ACF/PACF analysis, and model selection via AIC/BIC.',
        date: '2024',
        chartEmoji: '📈',
        link: '/quant-projects',
    },
]

export default function Home() {
    return (
        <div className="home">
            {/* Hero */}
            <section className="home__hero animate-in">
                <div className="home__hero-badge">🚀 Creator & Content Sharer</div>
                <h1 className="home__hero-title">
                    Hi, I'm <span className="home__hero-accent">Tom Tang</span>
                </h1>
                <p className="home__hero-subtitle">
                    Quantitative Finance enthusiast sharing insights on risk management, pricing models,
                    and market analysis. Currently pursuing a <strong>Master of Mathematical Finance</strong> at
                    the <strong>University of Toronto</strong>.
                </p>
                <div className="home__hero-credentials">
                    <span className="home__credential">🎓 MMF @ UofT</span>
                    <span className="home__credential">📊 CFA Level 2 Candidate</span>
                    <span className="home__credential">🏆 Dean's List (All Semesters)</span>
                </div>
            </section>

            {/* Skills */}
            <section className="home__skills animate-in animate-in-delay-1">
                <h2 className="section-title">Skills & Tools</h2>
                <div className="home__skills-grid">
                    {skills.map((skill) => (
                        <span key={skill} className="home__skill-tag">{skill}</span>
                    ))}
                </div>
            </section>

            {/* Featured Content */}
            <section className="home__featured animate-in animate-in-delay-2">
                <h2 className="section-title">📌 Featured Content</h2>
                {featuredPosts.map((post) => (
                    <PostCard key={post.title} {...post} />
                ))}
            </section>

            {/* Experience */}
            <section className="home__experience animate-in animate-in-delay-3">
                <h2 className="section-title">💼 Experience</h2>
                <div className="home__timeline">
                    {experience.map((exp) => (
                        <div key={exp.company + exp.role} className="home__timeline-item">
                            <div className="home__timeline-dot" />
                            <div className="home__timeline-content">
                                <div className="home__timeline-header">
                                    <h3 className="home__timeline-company">{exp.company}</h3>
                                    <span className="home__timeline-period">{exp.period}</span>
                                </div>
                                <p className="home__timeline-role">{exp.role} · {exp.location}</p>
                                <ul className="home__timeline-highlights">
                                    {exp.highlights.map((h, i) => (
                                        <li key={i}>{h}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Education */}
            <section className="home__education animate-in">
                <h2 className="section-title">🎓 Education</h2>
                <div className="home__edu-cards">
                    <div className="home__edu-card">
                        <h3>University of Toronto</h3>
                        <p className="home__edu-degree">Master of Mathematical Finance</p>
                        <p className="home__edu-period">Aug 2025 – Jul 2026</p>
                        <p className="home__edu-courses">Pricing Theory · Machine Learning · Numerical Methods</p>
                    </div>
                    <div className="home__edu-card">
                        <h3>University of Waterloo</h3>
                        <p className="home__edu-degree">B.S. Honours Math/FARM & B.S. Statistics</p>
                        <p className="home__edu-period">Sep 2020 – Aug 2025</p>
                        <p className="home__edu-courses">Option Greeks · Stochastic Process · Portfolio Management</p>
                    </div>
                </div>
            </section>
        </div>
    )
}

import { Link } from 'react-router-dom'
import './PostCard.css'

export default function PostCard({ title, tags, description, date, link, chartEmoji }) {
    const content = (
        <article className="post-card">
            {chartEmoji && (
                <div className="post-card__chart">
                    <span className="post-card__chart-emoji">{chartEmoji}</span>
                </div>
            )}
            <div className="post-card__body">
                {tags && tags.length > 0 && (
                    <div className="post-card__tags">
                        {tags.map((tag) => (
                            <span key={tag} className="tag tag--active">{tag}</span>
                        ))}
                    </div>
                )}
                <h3 className="post-card__title">{title}</h3>
                {description && <p className="post-card__desc">{description}</p>}
                {date && (
                    <div className="post-card__meta">
                        <span className="post-card__date">📅 {date}</span>
                    </div>
                )}
            </div>
        </article>
    )

    if (link) {
        return <Link to={link} className="post-card__link">{content}</Link>
    }
    return content
}

import Icon from './Icon.jsx'
import { formatDate } from '../utils/date.js'

function BlogCard({ article, index = 0, onClick, onCategory }) {
  return (
    <article className="article-row">
      <button className={`article-thumb thumb-${index % 4}`} onClick={onClick} aria-label={`Read ${article.title}`}><span>{article.category === 'React' ? 'R' : article.category === 'Tooling' ? '↗' : '✳'}</span></button>
      <button className="article-row-content" onClick={onClick}><span className="article-row-title">{article.title}</span><span className="article-row-description">{article.description}</span></button>
      <button className="article-category" onClick={() => onCategory?.(article.category)}>{article.category}</button>
      <span className="article-date">{formatDate(article.date)}</span>
      <button className="row-arrow" onClick={onClick} aria-label={`Open ${article.title}`}><Icon name="chevron" size={17} /></button>
    </article>
  )
}

export default BlogCard

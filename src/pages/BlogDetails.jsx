import EmptyState from '../components/EmptyState.jsx'
import Icon from '../components/Icon.jsx'
import { formatDate } from '../utils/date.js'

function BlogDetails({ article, onBack, onEdit, onDelete }) {
  if (!article) {
    return <EmptyState title="Article not found" message="This article may have been removed." action="Browse articles" onAction={onBack} />
  }

  return (
    <article className="detail-page">
      <button className="back-link" onClick={onBack}><span className="back-arrow">←</span> Back to all articles</button>
      <div className="detail-header"><div className="article-meta"><span className="category-pill">{article.category}</span><span><Icon name="clock" size={15} />{article.readTime}</span><span>{formatDate(article.date)}</span></div><div className="detail-actions"><button className="icon-button" onClick={onEdit} aria-label="Edit article"><Icon name="edit" size={17} /></button><button className="icon-button danger" onClick={onDelete} aria-label="Delete article"><Icon name="trash" size={17} /></button></div></div>
      <h1>{article.title}<span className="title-period">.</span></h1><p className="detail-description">{article.description}</p>
      <div className="detail-rule" />
      <div className="article-body">{article.content.split(/\n{2,}/).map((paragraph, index) => {
        const heading = paragraph.match(/^##\s+(.+)/)
        return heading ? <h2 key={index}>{heading[1]}</h2> : <p key={index}>{paragraph}</p>
      })}</div>
      <div className="article-end"><span />You’ve reached the end<span /></div>
    </article>
  )
}

export default BlogDetails

import BlogCard from '../components/BlogCard.jsx'
import EmptyState from '../components/EmptyState.jsx'

function Blogs({ articles, categories, activeCategory, onCategory, onOpen, search }) {
  return (
    <section className="listing-page">
      <p className="eyebrow"><span className="eyebrow-line" />THE LIBRARY</p>
      <div className="page-title-row"><div><h1>All articles<span className="title-period">.</span></h1><p className="welcome-copy">Ideas worth keeping, neatly gathered in one place.</p></div><span className="result-count">{articles.length} {articles.length === 1 ? 'article' : 'articles'}</span></div>
      <div className="filter-bar" role="group" aria-label="Filter by category">{categories.map((category) => <button key={category} className={`filter-chip ${activeCategory === category ? 'selected' : ''}`} onClick={() => onCategory(category)}>{category}</button>)}</div>
      {search && <p className="search-summary">Matching <strong>“{search}”</strong></p>}
      {articles.length > 0 ? <div className="article-list listing">{articles.map((article, index) => <BlogCard key={article.id} article={article} index={index} onClick={() => onOpen(`docs/${article.id}`)} />)}</div> : <EmptyState title="Nothing here just yet" message="No articles match those filters. Try another category or search." />}
    </section>
  )
}

export default Blogs

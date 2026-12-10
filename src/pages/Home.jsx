import BlogCard from '../components/BlogCard.jsx'
import EmptyState from '../components/EmptyState.jsx'
import Icon from '../components/Icon.jsx'

function Home({ articles, featuredArticle, search, onOpen, onBrowse, onCategory }) {
  const latestArticles = articles.filter((article) => article.id !== featuredArticle?.id).slice(0, 3)

  return (
    <>
      <section className="welcome-row">
        <div><p className="eyebrow"><span className="eyebrow-line" />YOUR KNOWLEDGE, IN ONE PLACE</p><h1>A good place to <span>begin.</span></h1><p className="welcome-copy">A home for the ideas, notes, and guides you want to come back to.</p></div>
        <div className="welcome-art" aria-hidden="true"><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-sun" /><div className="art-leaf leaf-one" /><div className="art-leaf leaf-two" /><div className="art-scribble">✳</div></div>
      </section>

      {search && <p className="search-summary">Showing results for <strong>“{search}”</strong></p>}
      {!search && featuredArticle && (
        <section className="featured-section">
          <div className="section-heading"><div><span className="section-kicker">A GOOD PLACE TO START</span><h2>Featured article</h2></div><button className="text-link" onClick={onBrowse}>Explore library <Icon name="arrow" size={16} /></button></div>
          <button className="featured-card" onClick={() => onOpen(`docs/${featuredArticle.id}`)}>
            <div className="featured-copy"><div className="article-meta"><span className="category-pill">{featuredArticle.category}</span><span>{featuredArticle.readTime}</span></div><h3>{featuredArticle.title}</h3><p>{featuredArticle.description}</p><span className="read-link">Read the article <Icon name="arrow" size={16} /></span></div>
            <div className="feature-visual" aria-hidden="true"><div className="visual-window"><div className="window-dots"><i /><i /><i /></div><div className="visual-line line-short" /><div className="visual-code"><span className="code-pink">const</span> <span className="code-blue">idea</span> = <span className="code-yellow">create</span>();</div><div className="visual-line" /><div className="visual-line line-mid" /><div className="visual-highlight" /><div className="visual-line line-short" /></div><span className="visual-spark">✳</span></div>
          </button>
        </section>
      )}

      <section className="recent-section">
        <div className="section-heading"><div><span className="section-kicker">KEEP EXPLORING</span><h2>{search ? 'Search results' : 'Recently added'}</h2></div><button className="text-link" onClick={onBrowse}>View all <Icon name="arrow" size={16} /></button></div>
        {articles.length > 0 ? <div className="article-list">{(search ? articles : latestArticles).slice(0, 4).map((article, index) => <BlogCard key={article.id} article={article} index={index} onClick={() => onOpen(`docs/${article.id}`)} onCategory={onCategory} />)}</div> : <EmptyState title="No articles found" message="Try a different search, or add your first article." />}
      </section>
    </>
  )
}

export default Home

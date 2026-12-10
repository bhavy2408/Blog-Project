import Icon from './Icon.jsx'

function Navbar({ route, articleCount, categories, search, onNavigate, onCategory, onSearch }) {
  const pageTitle = route.page === 'home'
    ? 'Overview'
    : route.page === 'blogs'
      ? 'All articles'
      : route.page === 'addBlog'
        ? 'New article'
        : route.page === 'editBlog'
          ? 'Edit article'
          : route.page === 'about'
            ? 'About'
            : 'Article'

  return (
    <>
      <aside className="sidebar">
        <a className="brand" href="#/" onClick={(event) => { event.preventDefault(); onNavigate('') }}>
          <span className="brand-mark"><Icon name="book" size={20} /></span>
          <span>paper<span className="brand-light">trail</span></span>
        </a>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          <button className={`nav-link ${route.page === 'home' ? 'active' : ''}`} onClick={() => onNavigate('')}><Icon name="home" />Overview</button>
          <button className={`nav-link ${route.page === 'blogs' || route.page === 'blogDetails' ? 'active' : ''}`} onClick={() => onNavigate('articles')}><Icon name="book" />All articles<span className="nav-count">{articleCount}</span></button>
          <button className={`nav-link ${route.page === 'about' ? 'active' : ''}`} onClick={() => onNavigate('about')}><Icon name="spark" />About</button>
        </nav>
        <div className="sidebar-divider" />
        <div className="workspace-label">TOPICS</div>
        <div className="topic-list">
          {categories.filter((category) => category !== 'All articles').map((category, index) => (
            <button key={category} className="topic-link" onClick={() => onCategory(category)}>
              <span className={`topic-dot dot-${index % 4}`} />{category}
            </button>
          ))}
        </div>
        <div className="sidebar-bottom">
          <div className="sidebar-note"><span className="note-icon"><Icon name="spark" size={16} /></span><strong>A little space to think.</strong><p>Your knowledge, thoughtfully organized.</p></div>
          <div className="profile"><div className="avatar">PT</div><div><strong>Personal workspace</strong><span>Free plan</span></div><span className="profile-menu">···</span></div>
        </div>
      </aside>

      <header className="topbar">
        <div className="breadcrumb"><span>Workspace</span><Icon name="chevron" size={14} /><strong>{pageTitle}</strong></div>
        <div className="topbar-actions">
          <label className="search-box"><Icon name="search" size={17} /><input aria-label="Search articles" placeholder="Search anything..." value={search} onChange={(event) => onSearch(event.target.value)} /><kbd>⌘ K</kbd></label>
          <button className="button button-primary top-add" onClick={() => onNavigate('new')}><Icon name="plus" size={17} /><span>New article</span></button>
        </div>
      </header>
    </>
  )
}

export default Navbar

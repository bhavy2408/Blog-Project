import { useEffect, useMemo, useState } from 'react'
import About from './pages/About.jsx'
import AddBlog from './pages/AddBlog.jsx'
import BlogDetails from './pages/BlogDetails.jsx'
import Blogs from './pages/Blogs.jsx'
import EditBlog from './pages/EditBlog.jsx'
import Footer from './components/Footer.jsx'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import { readArticles } from './data/articles.js'
import './App.css'

function routeFromHash() {
  const parts = window.location.hash.replace(/^#\/?/, '').split('/')
  if (parts[0] === 'new') return { page: 'addBlog' }
  if (parts[0] === 'edit' && parts[1]) return { page: 'editBlog', id: parts[1] }
  if (parts[0] === 'docs' && parts[1]) return { page: 'blogDetails', id: parts[1] }
  if (parts[0] === 'articles') return { page: 'blogs' }
  if (parts[0] === 'about') return { page: 'about' }
  return { page: 'home' }
}

function App() {
  const [route, setRoute] = useState(routeFromHash)
  const [articles, setArticles] = useState(readArticles)
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All articles')

  useEffect(() => {
    const syncRoute = () => setRoute(routeFromHash())
    window.addEventListener('hashchange', syncRoute)
    return () => window.removeEventListener('hashchange', syncRoute)
  }, [])

  useEffect(() => {
    try {
      window.localStorage.setItem('papertrail-articles', JSON.stringify(articles))
    } catch (error) {
      console.error('Could not save articles:', error)
    }
  }, [articles])

  const go = (path) => {
    window.location.hash = path
    setRoute(routeFromHash())
    window.scrollTo(0, 0)
  }

  const filteredArticles = useMemo(() => {
    const query = search.trim().toLowerCase()
    return articles.filter((article) => {
      const matchesCategory = activeCategory === 'All articles' || article.category === activeCategory
      const matchesSearch = !query || `${article.title} ${article.category} ${article.description}`.toLowerCase().includes(query)
      return matchesCategory && matchesSearch
    })
  }, [articles, activeCategory, search])

  const selectedArticle = articles.find((article) => article.id === route.id)
  const featuredArticle = articles.find((article) => article.featured) || articles[0]
  const categories = ['All articles', ...new Set(articles.map((article) => article.category))]

  const saveArticle = (values) => {
    if (route.id) {
      setArticles((current) => current.map((article) => article.id === route.id ? { ...article, ...values } : article))
      go(`docs/${route.id}`)
    } else {
      const id = `${Date.now()}`
      setArticles((current) => [{ ...values, id, date: new Date().toISOString().slice(0, 10) }, ...current])
      go(`docs/${id}`)
    }
  }

  const deleteArticle = (id) => {
    if (!window.confirm('Delete this article? This action cannot be undone.')) return
    setArticles((current) => current.filter((article) => article.id !== id))
    go('articles')
  }

  const handleSearch = (value) => {
    setSearch(value)
    if (value) setActiveCategory('All articles')
  }

  const openCategory = (category) => {
    setActiveCategory(category)
    go('articles')
  }

  return (
    <div className="app-shell">
      <main className="main-area">
        <Navbar
          route={route}
          articleCount={articles.length}
          categories={categories}
          search={search}
          onNavigate={go}
          onCategory={openCategory}
          onSearch={handleSearch}
        />
        <div className="content">
          {route.page === 'home' && (
            <Home
              articles={filteredArticles}
              featuredArticle={featuredArticle}
              search={search}
              onOpen={go}
              onBrowse={() => go('articles')}
              onCategory={openCategory}
            />
          )}
          {route.page === 'blogs' && (
            <Blogs
              articles={filteredArticles}
              categories={categories}
              activeCategory={activeCategory}
              onCategory={setActiveCategory}
              onOpen={go}
              search={search}
            />
          )}
          {route.page === 'blogDetails' && (
            <BlogDetails
              article={selectedArticle}
              onBack={() => go('articles')}
              onEdit={() => go(`edit/${selectedArticle?.id || route.id}`)}
              onDelete={() => deleteArticle(route.id)}
            />
          )}
          {route.page === 'addBlog' && <AddBlog onSave={saveArticle} onCancel={() => go('articles')} />}
          {route.page === 'editBlog' && (
            <EditBlog
              article={selectedArticle}
              onSave={saveArticle}
              onCancel={() => go(`docs/${route.id}`)}
            />
          )}
          {route.page === 'about' && <About />}
        </div>
        <Footer articleCount={articles.length} />
      </main>
    </div>
  )
}

export default App

import { useState } from 'react'
import Icon from './Icon.jsx'

function ArticleEditor({ article, onSave, onCancel }) {
  const [title, setTitle] = useState(article?.title || '')
  const [category, setCategory] = useState(article?.category || 'React')
  const [description, setDescription] = useState(article?.description || '')
  const [content, setContent] = useState(article?.content || '')
  const [error, setError] = useState('')

  const submit = (event) => {
    event.preventDefault()
    if (!title.trim() || !description.trim() || !content.trim()) {
      setError('Please complete the title, summary, and article content.')
      return
    }
    onSave({
      title: title.trim(),
      category,
      description: description.trim(),
      content: content.trim(),
      readTime: `${Math.max(1, Math.ceil(content.trim().split(/\s+/).length / 200))} min read`,
      featured: article?.featured || false,
    })
  }

  return (
    <section className="form-page">
      <button className="back-link" onClick={onCancel}><span className="back-arrow">←</span> Cancel and go back</button>
      <p className="eyebrow"><span className="eyebrow-line" />{article ? 'MAKE IT YOURS' : 'ADD TO YOUR LIBRARY'}</p>
      <h1>{article ? 'Edit article' : 'A new idea'}<span className="title-period">.</span></h1>
      <p className="welcome-copy">{article ? 'Make a thoughtful update to your article.' : 'Capture something worth remembering.'}</p>
      <form className="article-form" onSubmit={submit}>
        <label>Title<input autoFocus value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Give your article a clear title" /></label>
        <div className="form-two-col"><label>Topic<select value={category} onChange={(event) => setCategory(event.target.value)}><option>React</option><option>Tooling</option><option>Best practices</option><option>General</option></select></label><label>Short description<input value={description} onChange={(event) => setDescription(event.target.value)} placeholder="What should readers know?" /></label></div>
        <label>Article content<textarea value={content} onChange={(event) => setContent(event.target.value)} placeholder="Start writing here...&#10;&#10;Separate paragraphs with a blank line. Use ## at the start of a line for a section heading." rows={12} /></label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="form-footer"><span>Saved in your browser automatically.</span><div><button type="button" className="button button-quiet" onClick={onCancel}>Cancel</button><button className="button button-primary" type="submit">{article ? 'Save changes' : 'Publish article'}<Icon name="arrow" size={16} /></button></div></div>
      </form>
    </section>
  )
}

export default ArticleEditor

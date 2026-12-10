import ArticleEditor from '../components/ArticleEditor.jsx'

function EditBlog({ article, onSave, onCancel }) {
  return <ArticleEditor key={article?.id || 'missing-article'} article={article} onSave={onSave} onCancel={onCancel} />
}

export default EditBlog

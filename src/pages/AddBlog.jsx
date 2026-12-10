import ArticleEditor from '../components/ArticleEditor.jsx'

function AddBlog({ onSave, onCancel }) {
  return <ArticleEditor key="new-article" onSave={onSave} onCancel={onCancel} />
}

export default AddBlog

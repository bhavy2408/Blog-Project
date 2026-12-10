import Icon from './Icon.jsx'

function EmptyState({ title, message, action, onAction }) {
  return <div className="empty-state"><span className="empty-icon"><Icon name="search" size={21} /></span><h3>{title}</h3><p>{message}</p>{action && <button className="text-link" onClick={onAction}>{action} <Icon name="arrow" size={16} /></button>}</div>
}

export default EmptyState

import './Badge.css'

export default function Badge({ priority }) {
  return (
    <span className={`badge badge-${priority.toLowerCase()}`}>{priority}</span>
  )
}

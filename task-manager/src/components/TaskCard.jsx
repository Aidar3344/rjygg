import { Link } from 'react-router-dom'
import Badge from './Badge'
import './TaskCard.css'

export default function TaskCard({ task, onDelete }) {
  return (
    <article className='task-card'>
      <Badge priority={task.priority} />
      <h3>№{task.id}&nbsp; {task.title}</h3>
      <p>{task.desc}</p>
      <div className='task-card-actions'>
        <Link to={`/detail/${task.id}`}>Открыть</Link>
        <button type='button' onClick={() => onDelete(task.id)}>Удалить</button>
      </div>
    </article>
  )
}

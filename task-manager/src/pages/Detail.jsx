import { Link, useParams } from 'react-router-dom'
import Badge from '../components/Badge'
import './Detail.css'

export default function Detail({ tasks }) {
  const { id } = useParams()
  const task = tasks.find((item) => item.id === Number(id))

  return (
    <main className='container'>
      <article className='detail'>
        <Link to='/' className='detail-back'>
          <svg width='9' height='14' viewBox='0 0 9 14' fill='none' aria-hidden='true'>
            <path d='M8 1L2 7l6 6' stroke='currentColor' strokeWidth='2.5' />
          </svg>
          Назад
        </Link>

        {task ? (
          <>
            <div className='detail-top'>
              <h1>№{task.id}&nbsp; {task.title}</h1>
              <Badge priority={task.priority} />
            </div>
            <p>{task.desc}</p>
          </>
        ) : (
          <h1>Задача не найдена</h1>
        )}
      </article>
    </main>
  )
}

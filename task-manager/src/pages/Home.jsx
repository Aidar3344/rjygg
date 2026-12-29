import { useState } from 'react'
import Filter from '../components/Filter'
import TaskCard from '../components/TaskCard'
import TaskForm from '../components/TaskForm'
import './Home.css'

export default function Home({ tasks, onAdd, onDelete }) {
  const [filter, setFilter] = useState('Все')

  const visibleTasks = filter === 'Все'
    ? tasks
    : tasks.filter((task) => task.priority === filter)

  return (
    <main className='container home'>
      <h1>Задачи</h1>

      <h2>Форма добавления</h2>
      <TaskForm onAdd={onAdd} />

      <div className='home-list-top'>
        <h2>Список задач</h2>
        <Filter value={filter} onChange={setFilter} />
      </div>

      {visibleTasks.length > 0 ? (
        <div className='home-list'>
          {visibleTasks.map((task) => (
            <TaskCard key={task.id} task={task} onDelete={onDelete} />
          ))}
        </div>
      ) : (
        <p className='home-empty'>Задач нет</p>
      )}
    </main>
  )
}

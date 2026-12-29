import { useState } from 'react'
import { priorities } from '../data/tasks'
import './TaskForm.css'

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const [priority, setPriority] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim() || !desc.trim()) return

    onAdd({ title: title.trim(), desc: desc.trim(), priority })
    setTitle('')
    setDesc('')
    setPriority('')
  }

  return (
    <form className='task-form' onSubmit={handleSubmit}>
      <input
        type='text'
        placeholder='Название'
        aria-label='Название'
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <input
        type='text'
        placeholder='Описание'
        aria-label='Описание'
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        required
      />
      <select
        aria-label='Приоритет'
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        required
      >
        <option value='' disabled>Приоритет</option>
        {priorities.map((item) => (
          <option key={item} value={item}>{item}</option>
        ))}
      </select>
      <button type='submit'>Добавить</button>
    </form>
  )
}

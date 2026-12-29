import { useEffect, useState } from 'react'
import './App.css'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import About from './pages/About'
import Detail from './pages/Detail'
import { defaultTasks } from './data/tasks'

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks')
    return saved ? JSON.parse(saved) : defaultTasks
  })

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  const addTask = (task) => {
    const id = Math.max(0, ...tasks.map((item) => item.id)) + 1
    setTasks([...tasks, { id, ...task }])
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter((item) => item.id !== id))
  }

  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path='/' element={<Home tasks={tasks} onAdd={addTask} onDelete={deleteTask} />} />
        <Route path='/about' element={<About />} />
        <Route path='/detail/:id' element={<Detail tasks={tasks} />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

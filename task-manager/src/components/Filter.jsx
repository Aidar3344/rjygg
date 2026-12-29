import { useEffect, useRef, useState } from 'react'
import { priorities } from '../data/tasks'
import './Filter.css'

const options = ['Все', ...priorities]

export default function Filter({ value, onChange }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return

    const handleClick = (e) => {
      if (!ref.current.contains(e.target)) setOpen(false)
    }
    const handleKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', handleClick)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleClick)
      document.removeEventListener('keydown', handleKey)
    }
  }, [open])

  const handleSelect = (option) => {
    onChange(option)
    setOpen(false)
  }

  return (
    <div className='filter' ref={ref}>
      <button
        type='button'
        className='filter-button'
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {value === 'Все' ? 'Фильтры' : value}
        <svg className={open ? 'open' : ''} width='14' height='9' viewBox='0 0 14 9' fill='none' aria-hidden='true'>
          <path d='M1 1l6 6 6-6' stroke='currentColor' strokeWidth='2.5' />
        </svg>
      </button>

      {open && (
        <ul className='filter-list'>
          {options.map((option) => (
            <li key={option}>
              <button
                type='button'
                className={option === value ? 'selected' : ''}
                aria-pressed={option === value}
                onClick={() => handleSelect(option)}
              >
                {option}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

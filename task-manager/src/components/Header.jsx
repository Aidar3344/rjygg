import { NavLink } from 'react-router-dom'
import './Header.css'

export default function Header() {
  return (
    <header className='header'>
      <nav className='header-nav'>
        <NavLink to='/' end>Task Manager</NavLink>
        <NavLink to='/about'>О приложении</NavLink>
      </nav>
    </header>
  )
}

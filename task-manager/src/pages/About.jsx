import { Link } from 'react-router-dom'
import aboutImg from '../assets/about.png'
import './About.css'

const values = [
  {
    title: 'Просто и эффективно',
    desc: 'Наше приложение объединяет удобство и мощный функционал: создавайте задачи, отмечайте выполненные и управляйте своим временем.',
  },
  {
    title: 'Умный трекинг',
    desc: 'Система отслеживания помогает видеть прогресс, контролировать привычки и структурировать день в одном месте.',
  },
  {
    title: 'Современный дизайн',
    desc: 'Интерфейс, который идеально смотрится и работает на любом устройстве — понятно, аккуратно и приятно для глаз.',
  },
  {
    title: 'Персональные настройки',
    desc: 'Гибкие категории, напоминания и приоритеты — настройте приложение так, как удобно именно вам.',
  },
]

export default function About() {
  return (
    <main className='container about'>
      <section className='about-hero'>
        <div className='about-hero-text'>
          <p>
            Наше приложение помогает организовать задачи, следить за прогрессом
            и достигать целей каждый день — легко, удобно и без лишнего хаоса.
          </p>
          <Link to='/'>перейти к задачам</Link>
        </div>
        <img src={aboutImg} alt='Люди заполняют большой список задач' width='715' height='535' />
      </section>

      <section className='about-values'>
        <h2>Наши ценности</h2>
        <p className='about-values-desc'>
          Коротко и ясно о том, что делает наше приложение удобным, полезным
          и незаменимым для вашего ежедневного планирования.
        </p>
        <div className='about-values-list'>
          {values.map((item, index) => (
            <article key={item.title}>
              <span>0{index + 1}.</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

import React from 'react'
import { useTasks } from '../store/taskContext'

export default function Header() {
  const { theme, toggleTheme } = useTasks()

  return (
    <header className="header">
      <h1 className="title">Task Tracker</h1>
      <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
        {theme === 'light' ? '🌞 Light' : '🌙 Dark'}
      </button>
    </header>
  )
}

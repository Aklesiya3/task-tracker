import React from 'react'
import { useTasks } from '../store/taskContext'

export default function Stats() {
  const { tasks } = useTasks()
  const total = tasks.length
  const completed = tasks.filter(t => t.completed).length
  const remaining = total - completed

  return (
    <section className="page stats">
      <h2>Stats</h2>
      <ul className="stats-list">
        <li>Total tasks: <strong>{total}</strong></li>
        <li>Completed: <strong>{completed}</strong></li>
        <li>Remaining: <strong>{remaining}</strong></li>
      </ul>
    </section>
  )
}

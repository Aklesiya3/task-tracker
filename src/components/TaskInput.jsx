import React, { useState } from 'react'
import { useTasks } from '../store/taskContext'

export default function TaskInput() {
  const [value, setValue] = useState('')
  const { addTask } = useTasks()

  const onAdd = (e) => {
    e.preventDefault()
    if (!addTask(value)) return
    setValue('')
  }

  return (
    <form className="task-input" onSubmit={onAdd}>
      <input
        aria-label="Task text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Add a new task"
      />
      <button type="submit">Add Task</button>
    </form>
  )
}

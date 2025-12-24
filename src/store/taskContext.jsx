import React, { createContext, useContext, useEffect, useState } from 'react'

const TaskContext = createContext(null)

const TASKS_KEY = 'task_tracker_tasks_v1'
const THEME_KEY = 'task_tracker_theme_v1'

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(() => {
    try {
      const raw = localStorage.getItem(TASKS_KEY)
      return raw ? JSON.parse(raw) : []
    } catch (e) {
      return []
    }
  })

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(THEME_KEY) || 'light'
    } catch (e) {
      return 'light'
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(TASKS_KEY, JSON.stringify(tasks))
    } catch (e) {}
  }, [tasks])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem(THEME_KEY, theme)
    } catch (e) {}
  }, [theme])

  const addTask = (text) => {
    const trimmed = text.trim()
    if (!trimmed) return false
    const newTask = {
      id: Date.now().toString() + Math.random().toString(36).slice(2, 8),
      text: trimmed,
      completed: false,
    }
    setTasks((s) => [newTask, ...s])
    return true
  }

  const toggleComplete = (id) => {
    setTasks((s) => s.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  const deleteTask = (id) => {
    setTasks((s) => s.filter(t => t.id !== id))
  }

  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))

  return (
    <TaskContext.Provider value={{ tasks, addTask, toggleComplete, deleteTask, theme, toggleTheme }}>
      {children}
    </TaskContext.Provider>
  )
}

export function useTasks() {
  const ctx = useContext(TaskContext)
  if (!ctx) throw new Error('useTasks must be used within TaskProvider')
  return ctx
}

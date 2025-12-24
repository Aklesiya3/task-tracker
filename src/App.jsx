import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Stats from './pages/Stats'
import Header from './components/Header'

export default function App() {
  return (
    <div className="app-container">
      <Header />
      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/stats">Stats</Link>
      </nav>
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/stats" element={<Stats />} />
        </Routes>
      </main>
    </div>
  )
}

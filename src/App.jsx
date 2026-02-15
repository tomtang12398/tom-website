import { useState, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import RightPanel from './components/RightPanel'
import MobileHeader from './components/MobileHeader'
import Home from './pages/Home'
import QuantProjects from './pages/QuantProjects'
import MacroViews from './pages/MacroViews'
import TechnicalAnalysis from './pages/TechnicalAnalysis'
import BookResearch from './pages/BookResearch'
import './App.css'

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode')
    return saved ? JSON.parse(saved) : false
  })
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light')
    localStorage.setItem('darkMode', JSON.stringify(darkMode))
  }, [darkMode])

  // Close sidebar on route change (mobile)
  useEffect(() => {
    setSidebarOpen(false)
  }, [location])

  return (
    <div className="app-layout">
      <MobileHeader onMenuClick={() => setSidebarOpen(true)} />
      <Sidebar
        darkMode={darkMode}
        onToggleDark={() => setDarkMode(!darkMode)}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}
      <div className="main-area">
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/quant-projects" element={<QuantProjects />} />
            <Route path="/macro-views" element={<MacroViews />} />
            <Route path="/technical-analysis" element={<TechnicalAnalysis />} />
            <Route path="/book-research" element={<BookResearch />} />
          </Routes>
        </div>
        <RightPanel />
      </div>
    </div>
  )
}

export default App

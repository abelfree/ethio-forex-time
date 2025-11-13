import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useAppStore } from './store/appStore'
import Dashboard from './pages/Dashboard'
import Settings from './pages/Settings'
import LearningHub from './pages/LearningHub'
import Header from './components/Header'
import Navigation from './components/Navigation'

export default function App() {
  const { i18n } = useTranslation()
  const { theme } = useAppStore()
  const [currentPage, setCurrentPage] = useState('dashboard')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = i18n.language === 'am' ? 'am' : 'en'
  }, [i18n.language])

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />
      case 'learning':
        return <LearningHub />
      case 'settings':
        return <Settings />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <Header />
      <main className="flex-1 overflow-y-auto pb-20">
        {renderPage()}
      </main>
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
    </div>
  )
}

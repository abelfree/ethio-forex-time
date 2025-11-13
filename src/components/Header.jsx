import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useAppStore } from '../store/appStore'
import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import timezone from 'dayjs/plugin/timezone'

dayjs.extend(utc)
dayjs.extend(timezone)

export default function Header() {
  const { t, i18n } = useTranslation()
  const { theme, setTheme, timeFormat } = useAppStore()
  const [currentTime, setCurrentTime] = useState(new Date())
  const [showLangMenu, setShowLangMenu] = useState(false)
  const [showThemeMenu, setShowThemeMenu] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const eathTime = dayjs(currentTime).tz('Africa/Addis_Ababa')
  const timeStr = eathTime.format(timeFormat === '24' ? 'HH:mm:ss' : 'hh:mm:ss A')
  const dateStr = eathTime.format('dddd, MMMM D')

  return (
    <header className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm z-50">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
              {t('appTitle')}
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">{dateStr}</p>
          </div>
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={() => setShowThemeMenu(!showThemeMenu)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition"
              title="Theme"
            >
              {theme === 'dark' ? '🌙' : '☀️'}
            </button>

            {/* Language Toggle */}
            <button
              onClick={() => setShowLangMenu(!showLangMenu)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition text-sm font-medium"
              title="Language"
            >
              {i18n.language === 'am' ? '🇪🇹' : '🇬🇧'}
            </button>
          </div>
        </div>

        {/* Digital Clock */}
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-gray-700 dark:to-gray-600 rounded-lg p-4 font-mono text-2xl font-bold text-center text-indigo-600 dark:text-indigo-300">
          {timeStr}
        </div>

        {/* Theme Menu */}
        {showThemeMenu && (
          <div className="absolute top-24 right-16 bg-white dark:bg-gray-700 rounded-lg shadow-lg p-2 z-50">
            <button
              onClick={() => {
                setTheme('light')
                setShowThemeMenu(false)
              }}
              className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 rounded text-sm"
            >
              ☀️ Light
            </button>
            <button
              onClick={() => {
                setTheme('dark')
                setShowThemeMenu(false)
              }}
              className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 rounded text-sm"
            >
              🌙 Dark
            </button>
          </div>
        )}

        {/* Language Menu */}
        {showLangMenu && (
          <div className="absolute top-24 right-4 bg-white dark:bg-gray-700 rounded-lg shadow-lg p-2 z-50">
            <button
              onClick={() => {
                i18n.changeLanguage('en')
                localStorage.setItem('language', 'en')
                setShowLangMenu(false)
              }}
              className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 rounded text-sm"
            >
              🇬🇧 English
            </button>
            <button
              onClick={() => {
                i18n.changeLanguage('am')
                localStorage.setItem('language', 'am')
                setShowLangMenu(false)
              }}
              className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 rounded text-sm"
            >
              🇪🇹 Amharic
            </button>
          </div>
        )}
      </div>
    </header>
  )
}

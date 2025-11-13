import { useTranslation } from 'react-i18next'
import { useAppStore } from '../store/appStore'

export default function Settings() {
  const { t, i18n } = useTranslation()
  const {
    theme,
    setTheme,
    timeFormat,
    setTimeFormat,
    calendarMode,
    setCalendarMode,
    alerts,
    removeAlert,
  } = useAppStore()

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-6">{t('settings')}</h1>

      {/* Appearance */}
      <div className="card mb-6">
        <h2 className="font-bold text-lg mb-4">Appearance</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-medium">{t('theme')}</span>
            <div className="flex gap-2">
              <button
                onClick={() => setTheme('light')}
                className={`px-4 py-2 rounded-lg transition ${
                  theme === 'light'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-700'
                }`}
              >
                ☀️ Light
              </button>
              <button
                onClick={() => setTheme('dark')}
                className={`px-4 py-2 rounded-lg transition ${
                  theme === 'dark'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-700'
                }`}
              >
                🌙 Dark
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-gray-300 dark:border-gray-600">
            <span className="font-medium">Time Format</span>
            <select
              value={timeFormat}
              onChange={(e) => setTimeFormat(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700"
            >
              <option value="24">24-hour</option>
              <option value="12">12-hour</option>
            </select>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-gray-300 dark:border-gray-600">
            <span className="font-medium">Calendar</span>
            <div className="flex gap-2">
              <button
                onClick={() => setCalendarMode('gregorian')}
                className={`px-4 py-2 rounded-lg transition ${
                  calendarMode === 'gregorian'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-700'
                }`}
              >
                Gregorian
              </button>
              <button
                onClick={() => setCalendarMode('ethiopian')}
                className={`px-4 py-2 rounded-lg transition ${
                  calendarMode === 'ethiopian'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-700'
                }`}
              >
                Ethiopian
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Language */}
      <div className="card mb-6">
        <h2 className="font-bold text-lg mb-4">{t('language')}</h2>
        <div className="flex gap-2">
          <button
            onClick={() => {
              i18n.changeLanguage('en')
              localStorage.setItem('language', 'en')
            }}
            className={`flex-1 px-4 py-2 rounded-lg transition ${
              i18n.language === 'en'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-200 dark:bg-gray-700'
            }`}
          >
            🇬🇧 English
          </button>
          <button
            onClick={() => {
              i18n.changeLanguage('am')
              localStorage.setItem('language', 'am')
            }}
            className={`flex-1 px-4 py-2 rounded-lg transition ${
              i18n.language === 'am'
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-200 dark:bg-gray-700'
            }`}
          >
            🇪🇹 Amharic
          </button>
        </div>
      </div>

      {/* Active Alerts */}
      {alerts.length > 0 && (
        <div className="card">
          <h2 className="font-bold text-lg mb-4">Active Alerts</h2>
          <div className="space-y-2">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className="flex items-center justify-between p-3 bg-gray-100 dark:bg-gray-700 rounded-lg"
              >
                <div className="text-sm">
                  <p className="font-medium">{alert.market}</p>
                  <p className="text-gray-600 dark:text-gray-400">
                    {alert.minutesBefore}m before • {alert.type}
                  </p>
                </div>
                <button
                  onClick={() => removeAlert(alert.id)}
                  className="text-red-600 hover:text-red-700 font-medium text-sm"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* About */}
      <div className="card mt-6">
        <h2 className="font-bold text-lg mb-4">About</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
          <strong>Forex Time Ethiopia</strong> v1.0.0
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Real-time Forex Market Time Zone Converter designed for Ethiopian traders.
        </p>
      </div>
    </div>
  )
}

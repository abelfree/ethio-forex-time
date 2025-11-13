import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import SessionCard from '../components/SessionCard'
import { FOREX_SESSIONS, getMarketOverlaps } from '../utils/forexData'
import { useAppStore } from '../store/appStore'
import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import timezone from 'dayjs/plugin/timezone'

dayjs.extend(utc)
dayjs.extend(timezone)

export default function Dashboard() {
  const { t } = useTranslation()
  const { addAlert } = useAppStore()
  const [overlaps, setOverlaps] = useState([])
  const [showAlertForm, setShowAlertForm] = useState(false)
  const [selectedSession, setSelectedSession] = useState(null)
  const [alertConfig, setAlertConfig] = useState({
    minutes: 10,
    type: 'push',
  })

  useEffect(() => {
    const newOverlaps = getMarketOverlaps()
    setOverlaps(newOverlaps)
  }, [])

  const handleSetAlert = (session) => {
    setSelectedSession(session)
    setShowAlertForm(true)
  }

  const handleSaveAlert = () => {
    if (selectedSession) {
      addAlert({
        market: selectedSession.name,
        minutesBefore: alertConfig.minutes,
        type: alertConfig.type,
        enabled: true,
      })
      setShowAlertForm(false)
      setSelectedSession(null)
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      {/* Market Overlaps Section */}
      {overlaps.length > 0 && (
        <div className="mb-8 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
          <h2 className="font-bold text-lg text-blue-900 dark:text-blue-300 mb-3">
            🔔 {t('learning')} Market Overlaps Today
          </h2>
          <div className="space-y-2">
            {overlaps.map((overlap, idx) => (
              <p key={idx} className="text-sm text-blue-800 dark:text-blue-200">
                <strong>{overlap.markets.join(' & ')}</strong> overlap from{' '}
                {overlap.start.format('HH:mm')} to {overlap.end.format('HH:mm')} EAT
                <br />
                <span className="text-xs">Peak trading volume period</span>
              </p>
            ))}
          </div>
        </div>
      )}

      {/* Sessions */}
      <h2 className="text-xl font-bold mb-4">{t('dashboard')} Markets</h2>
      <div>
        {Object.values(FOREX_SESSIONS).map((session) => (
          <SessionCard
            key={session.name}
            session={session}
            onSetAlert={handleSetAlert}
          />
        ))}
      </div>

      {/* Alert Modal */}
      {showAlertForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="card max-w-sm w-full mx-4">
            <h3 className="font-bold text-lg mb-4">
              {t('actions.setAlert')} - {selectedSession?.name}
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Alert before session opens
                </label>
                <div className="flex gap-2">
                  {[5, 10, 15, 30].map((min) => (
                    <button
                      key={min}
                      onClick={() => setAlertConfig({ ...alertConfig, minutes: min })}
                      className={`flex-1 py-2 rounded text-sm font-medium transition ${
                        alertConfig.minutes === min
                          ? 'bg-indigo-600 text-white'
                          : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100'
                      }`}
                    >
                      {min}m
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Notification type
                </label>
                <select
                  value={alertConfig.type}
                  onChange={(e) => setAlertConfig({ ...alertConfig, type: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700"
                >
                  <option value="push">Push notification</option>
                  <option value="sound">Sound alert</option>
                  <option value="vibration">Vibration</option>
                </select>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={handleSaveAlert}
                  className="btn-primary flex-1"
                >
                  Set Alert
                </button>
                <button
                  onClick={() => setShowAlertForm(false)}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

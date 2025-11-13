import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import timezone from 'dayjs/plugin/timezone'
import { getSessionStatus, getSessionTimesInLocalTZ } from '../utils/forexData'

dayjs.extend(utc)
dayjs.extend(timezone)

export default function SessionCard({ session, onSetAlert }) {
  const { t } = useTranslation()
  const [status, setStatus] = useState({})
  const [times, setTimes] = useState({})
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    const updateStatus = () => {
      setStatus(getSessionStatus(session))
      setTimes(getSessionTimesInLocalTZ(session))
    }
    updateStatus()
    const timer = setInterval(updateStatus, 60000)
    return () => clearInterval(timer)
  }, [session])

  const statusColor = {
    open: 'text-green-600 dark:text-green-400',
    closed: 'text-red-600 dark:text-red-400',
  }

  const statusBg = {
    open: 'bg-green-100 dark:bg-green-900/30',
    closed: 'bg-red-100 dark:bg-red-900/30',
  }

  const statusDot = {
    open: '🟢',
    closed: '🔴',
  }

  return (
    <div
      className={`session-card mb-4 cursor-pointer ${statusBg[status.status] || ''}`}
      onClick={() => setExpanded(!expanded)}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{statusDot[status.status]}</span>
          <div>
            <h3 className="font-bold text-lg">{session.name}</h3>
            <p className={`text-sm font-medium ${statusColor[status.status]}`}>
              {status.status === 'open'
                ? `${t('status.open')} • Closes in ${status.timeUntilClose}m`
                : `${t('status.closed')} • Opens in ${status.timeUntilOpen}m`}
            </p>
          </div>
        </div>
      </div>

      {/* Timeline Bar */}
      <div className="mb-3 bg-gray-200 dark:bg-gray-700 h-1 rounded-full relative overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${
            session.color === 'sydney' ? 'bg-sydney' :
            session.color === 'tokyo' ? 'bg-tokyo' :
            session.color === 'london' ? 'bg-london' :
            'bg-newyork'
          }`}
          style={{ width: status.status === 'open' ? '50%' : '0%' }}
        />
      </div>

      {/* Times */}
      <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-3">
        <span>{t('time.open')}: {times.openFormatted} EAT</span>
        <span>{t('time.close')}: {times.closeFormatted} EAT</span>
      </div>

      {/* Expanded Details */}
      {expanded && (
        <div className="mt-4 pt-4 border-t border-gray-300 dark:border-gray-600 space-y-3">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            <strong>Session Hours:</strong> {times.openFormatted} - {times.closeFormatted} (EAT)
          </p>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            <strong>Type:</strong> {session.sessionLabel} Session
          </p>
          <div className="flex gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation()
                onSetAlert(session)
              }}
              className="btn-primary text-sm flex-1"
            >
              {t('actions.setAlert')}
            </button>
            <button className="btn-secondary text-sm flex-1">
              {t('actions.learnMore')}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

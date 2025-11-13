import { useTranslation } from 'react-i18next'

export default function Navigation({ currentPage, onPageChange }) {
  const { t } = useTranslation()

  const navItems = [
    { id: 'dashboard', label: t('dashboard'), icon: '📊' },
    { id: 'learning', label: t('learning'), icon: '📚' },
    { id: 'settings', label: t('settings'), icon: '⚙️' },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 shadow-lg">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-around items-center">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`flex flex-col items-center gap-1 py-3 px-4 font-medium transition ${
                currentPage === item.id
                  ? 'text-indigo-600 dark:text-indigo-400'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="text-xs">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}

import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  en: {
    translation: {
      appTitle: 'Forex Time Ethiopia',
      dashboard: 'Dashboard',
      settings: 'Settings',
      learning: 'Learning Hub',
      alerts: 'Alerts',
      sessions: {
        sydney: 'Sydney',
        tokyo: 'Tokyo',
        london: 'London',
        newyork: 'New York',
      },
      status: {
        open: 'Open',
        closed: 'Closed',
        opening: 'Opening Soon',
      },
      market: {
        sydney: 'Sydney Market',
        tokyo: 'Tokyo Market',
        london: 'London Market',
        newyork: 'New York Market',
      },
      time: {
        open: 'Opens at',
        close: 'Closes at',
        timezone: 'Timezone',
      },
      actions: {
        setAlert: 'Set Alert',
        learnMore: 'Learn More',
        close: 'Close',
      },
      theme: 'Theme',
      language: 'Language',
    },
  },
  am: {
    translation: {
      appTitle: 'ፍሪ ጊዜ ኢትዮጵያ',
      dashboard: ' dashboard',
      settings: 'ቅንብራት',
      learning: 'ትምህርት መሃል',
      alerts: 'ማንቂያ',
      sessions: {
        sydney: 'ሲድኒ',
        tokyo: 'ቶክዮ',
        london: 'ለንደን',
        newyork: 'ኒውዮርክ',
      },
      status: {
        open: 'ክፍት',
        closed: 'ታግዷል',
        opening: 'በቅርቡ ይከፈታል',
      },
      market: {
        sydney: 'ሲድኒ ገበያ',
        tokyo: 'ቶክዮ ገበያ',
        london: 'ለንደን ገበያ',
        newyork: 'ኒውዮርክ ገበያ',
      },
      time: {
        open: 'ይከፈታል',
        close: 'ይዝጋል',
        timezone: 'የሰዓት ክልል',
      },
      actions: {
        setAlert: 'ማንቂያ ያዘጋጁ',
        learnMore: 'ተጨማሪ ይወቁ',
        close: 'ዝጋ',
      },
      theme: 'ገጽታ',
      language: 'ቋንቋ',
    },
  },
}

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem('language') || 'en',
    interpolation: {
      escapeValue: false,
    },
  })

export default i18n

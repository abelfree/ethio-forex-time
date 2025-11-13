import { create } from 'zustand'
import { subscribeWithSelector } from 'zustand/middleware'

export const useAppStore = create(
  subscribeWithSelector((set) => ({
    theme: localStorage.getItem('theme') || 'light',
    language: localStorage.getItem('language') || 'en',
    timeFormat: localStorage.getItem('timeFormat') || '24',
    calendarMode: localStorage.getItem('calendarMode') || 'gregorian',
    alerts: JSON.parse(localStorage.getItem('alerts') || '[]'),
    
    setTheme: (theme) => {
      localStorage.setItem('theme', theme)
      set({ theme })
    },
    
    setLanguage: (language) => {
      localStorage.setItem('language', language)
      set({ language })
    },
    
    setTimeFormat: (format) => {
      localStorage.setItem('timeFormat', format)
      set({ timeFormat: format })
    },
    
    setCalendarMode: (mode) => {
      localStorage.setItem('calendarMode', mode)
      set({ calendarMode: mode })
    },
    
    addAlert: (alert) => set((state) => {
      const newAlerts = [...state.alerts, { ...alert, id: Date.now() }]
      localStorage.setItem('alerts', JSON.stringify(newAlerts))
      return { alerts: newAlerts }
    }),
    
    removeAlert: (id) => set((state) => {
      const newAlerts = state.alerts.filter(a => a.id !== id)
      localStorage.setItem('alerts', JSON.stringify(newAlerts))
      return { alerts: newAlerts }
    }),
  }))
)

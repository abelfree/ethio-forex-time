# Forex Time Ethiopia 🇪🇹

A Progressive Web App for real-time Forex Market Time Zone Conversion optimized for Ethiopian traders.

## Features

- ✅ Real-time Forex market session tracking (Sydney, Tokyo, London, New York)
- ✅ Market session times converted to Ethiopian local time (EAT)
- ✅ Market overlap detection with peak trading hours
- ✅ Customizable alerts & alarms
- ✅ Bilingual support (Amharic 🇪🇹 & English 🇬🇧)
- ✅ Dark/Light theme
- ✅ Offline functionality (PWA)
- ✅ Mobile-first responsive design
- ✅ Educational learning hub
- ✅ No backend required (all local data)

## Quick Start

### Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.jsx
│   ├── Navigation.jsx
│   └── SessionCard.jsx
├── pages/              # Page components
│   ├── Dashboard.jsx   # Main market view
│   ├── Settings.jsx    # User preferences
│   └── LearningHub.jsx # Educational content
├── store/              # State management (Zustand)
│   └── appStore.js
├── utils/              # Utilities & helpers
│   └── forexData.js    # Market session logic
├── i18n.js             # Internationalization
├── App.jsx
└── main.jsx
```

## Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **State**: Zustand
- **Time/Date**: Day.js with timezone support
- **i18n**: i18next (Amharic + English)
- **PWA**: Vite PWA plugin
- **API**: Axios (ready for future enhancements)

## Key Components

### Dashboard
- Live market session cards
- Market overlap indicators
- Quick alert setup
- Session status badges (open/closed)

### Settings
- Theme toggling (light/dark)
- Language selection (Amharic/English)
- Time format (12/24 hour)
- Calendar mode (Gregorian/Ethiopian)
- Alert management

### Learning Hub
- Forex basics articles
- Market hours explanation
- Best trading times for Ethiopia
- Timezone guides

## Market Hours (Ethiopian Time - EAT, UTC+3)

| Market | Opens | Closes | Peak Time |
|--------|-------|--------|-----------|
| Sydney | 10:00 PM | 7:00 AM | Evening |
| Tokyo | 6:00 AM | 3:00 PM | Morning |
| London | 10:00 AM | 7:00 PM | Mid-day |
| New York | 1:30 PM | 10:00 PM | Afternoon |

### Best Trading Time for Ethiopia
**1:00 PM - 6:00 PM EAT** (London-New York overlap) - Highest volume & liquidity

## Features in Development

- [ ] Push notifications for market opens/closes
- [ ] Sound & vibration alerts
- [ ] Real-time forex data integration
- [ ] Advanced charting
- [ ] Portfolio tracker
- [ ] News feed integration

## Installation as PWA

1. Open the app in a modern browser (Chrome, Firefox, Safari)
2. Look for "Install" or "Add to Home Screen" prompt
3. Click to add the app to your home screen

The app works offline with cached data.

## Localization

The app supports both Amharic and English with full RTL support planned. Switch languages instantly in the header or settings.

## Dark Mode

Automatic dark mode detection based on system preferences. Toggle manually in settings.

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Android)

## Contributing

To improve the app:

1. Create a feature branch
2. Make changes
3. Test thoroughly
4. Submit pull request

## License

MIT

## Contact

Built with 💙 for Ethiopian Forex traders.

---

**Disclaimer**: This app provides market hours information for educational purposes. Always verify times with official sources before trading.

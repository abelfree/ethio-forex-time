import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import timezone from 'dayjs/plugin/timezone'

dayjs.extend(utc)
dayjs.extend(timezone)

export const FOREX_SESSIONS = {
  sydney: {
    name: 'Sydney',
    color: 'sydney',
    timezone: 'Australia/Sydney',
    open: { hour: 10, minute: 0 }, // Sydney local time
    close: { hour: 19, minute: 0 },
    sessionLabel: 'Asian',
  },
  tokyo: {
    name: 'Tokyo',
    color: 'tokyo',
    timezone: 'Asia/Tokyo',
    open: { hour: 9, minute: 0 },
    close: { hour: 18, minute: 0 },
    sessionLabel: 'Asian',
  },
  london: {
    name: 'London',
    color: 'london',
    timezone: 'Europe/London',
    open: { hour: 8, minute: 0 },
    close: { hour: 17, minute: 0 },
    sessionLabel: 'European',
  },
  newyork: {
    name: 'New York',
    color: 'newyork',
    timezone: 'America/New_York',
    open: { hour: 13, minute: 30 },
    close: { hour: 22, minute: 0 },
    sessionLabel: 'American',
  },
}

export const getSessionStatus = (session, date = new Date()) => {
  const localTime = dayjs(date).tz(session.timezone)
  const openTime = localTime
    .hour(session.open.hour)
    .minute(session.open.minute)
    .second(0)
  const closeTime = localTime
    .hour(session.close.hour)
    .minute(session.close.minute)
    .second(0)

  if (localTime.isBefore(openTime)) {
    return {
      status: 'closed',
      nextOpen: openTime,
      timeUntilOpen: openTime.diff(localTime, 'minute'),
    }
  } else if (localTime.isBefore(closeTime)) {
    return {
      status: 'open',
      nextClose: closeTime,
      timeUntilClose: closeTime.diff(localTime, 'minute'),
    }
  } else {
    const tomorrowOpen = openTime.add(1, 'day')
    return {
      status: 'closed',
      nextOpen: tomorrowOpen,
      timeUntilOpen: tomorrowOpen.diff(localTime, 'minute'),
    }
  }
}

export const getSessionTimesInLocalTZ = (session, localTZ = 'Africa/Addis_Ababa') => {
  const now = dayjs().tz(localTZ)
  const sessionTZ = dayjs().tz(session.timezone)
  
  const openInSession = sessionTZ
    .hour(session.open.hour)
    .minute(session.open.minute)
    .second(0)
  const closeInSession = sessionTZ
    .hour(session.close.hour)
    .minute(session.close.minute)
    .second(0)

  // Convert to local timezone
  const openInLocal = openInSession.tz(localTZ)
  const closeInLocal = closeInSession.tz(localTZ)

  return {
    openLocal: openInLocal,
    closeLocal: closeInLocal,
    openFormatted: openInLocal.format('HH:mm'),
    closeFormatted: closeInLocal.format('HH:mm'),
  }
}

export const getMarketOverlaps = (localTZ = 'Africa/Addis_Ababa') => {
  const overlaps = []
  const sessions = Object.values(FOREX_SESSIONS)

  for (let i = 0; i < sessions.length; i++) {
    for (let j = i + 1; j < sessions.length; j++) {
      const s1 = sessions[i]
      const s2 = sessions[j]
      
      const t1 = getSessionTimesInLocalTZ(s1, localTZ)
      const t2 = getSessionTimesInLocalTZ(s2, localTZ)

      if (
        t1.openLocal.isBefore(t2.closeLocal) &&
        t2.openLocal.isBefore(t1.closeLocal)
      ) {
        // Calculate overlap start and end times
        const overlapStart = t1.openLocal.isAfter(t2.openLocal) ? t1.openLocal : t2.openLocal
        const overlapEnd = t1.closeLocal.isBefore(t2.closeLocal) ? t1.closeLocal : t2.closeLocal
        
        overlaps.push({
          markets: [s1.name, s2.name],
          start: overlapStart,
          end: overlapEnd,
        })
      }
    }
  }

  return overlaps
}

export const getTradingVolume = (hour) => {
  // Simulate trading volume curve
  // Peak during overlaps, lower during off-hours
  const sydney = FOREX_SESSIONS.sydney
  const tokyo = FOREX_SESSIONS.tokyo
  const london = FOREX_SESSIONS.london
  const newyork = FOREX_SESSIONS.newyork

  let volume = 0
  if (hour >= london.open.hour && hour < london.close.hour) volume += 0.3
  if (hour >= newyork.open.hour && hour < newyork.close.hour) volume += 0.3
  if (hour >= tokyo.open.hour && hour < tokyo.close.hour) volume += 0.2
  if (hour >= sydney.open.hour && hour < sydney.close.hour) volume += 0.2

  // Boost for overlaps
  if (hour >= 13 && hour < 17) volume += 0.3 // London-New York overlap

  return Math.min(volume, 1)
}

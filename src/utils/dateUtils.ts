import { wedding } from '../config/wedding'

export function parseWeddingDate(): Date {
  const [year, month, day] = wedding.date.split('-').map(Number)
  const [hours, minutes] = wedding.time.split(':').map(Number)
  return new Date(year, month - 1, day, hours, minutes, 0)
}

export interface CountdownValues { days: number; hours: number; minutes: number; seconds: number; isPast: boolean }
export function getCountdown(targetDate: Date, now = new Date()): CountdownValues {
  const diff = targetDate.getTime() - now.getTime()
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true }
  return { days: Math.floor(diff / 86400000), hours: Math.floor(diff / 3600000 % 24), minutes: Math.floor(diff / 60000 % 60), seconds: Math.floor(diff / 1000 % 60), isPast: false }
}
export const padTime = (value: number) => value.toString().padStart(2, '0')

import { wedding } from '../config/wedding'
import type { Locale } from '../i18n'

const UZ_MONTHS = [
  'Yanvar',
  'Fevral',
  'Mart',
  'Aprel',
  'May',
  'Iyun',
  'Iyul',
  'Avgust',
  'Sentabr',
  'Oktabr',
  'Noyabr',
  'Dekabr',
] as const

const UZ_WEEKDAYS = [
  'yakshanba',
  'dushanba',
  'seshanba',
  'chorshanba',
  'payshanba',
  'juma',
  'shanba',
] as const

export function parseWeddingDate(): Date {
  const [year, month, day] = wedding.date.split('-').map(Number)
  const [hours, minutes] = wedding.time.split(':').map(Number)
  return new Date(year, month - 1, day, hours, minutes, 0)
}

export function getWeddingDateParts(date = parseWeddingDate()) {
  return {
    day: date.getDate().toString(),
    month: date.getMonth(),
    year: date.getFullYear().toString(),
  }
}

function intlLocale(locale: Locale): string {
  if (locale === 'ru') return 'ru-RU'
  if (locale === 'en') return 'en-GB'
  return 'uz-UZ'
}

/** Uzbek month names — Intl.DateTimeFormat('uz-UZ') is unreliable on Windows (shows M08). */
export function formatMonth(date: Date, locale: Locale): string {
  if (locale === 'uz') return UZ_MONTHS[date.getMonth()]
  return new Intl.DateTimeFormat(intlLocale(locale), { month: 'long' }).format(date)
}

export function formatWeekday(date: Date, locale: Locale): string {
  if (locale === 'uz') return UZ_WEEKDAYS[date.getDay()]
  return new Intl.DateTimeFormat(intlLocale(locale), { weekday: 'long' }).format(date)
}

export function formatFullDate(date: Date, locale: Locale): string {
  if (locale === 'uz') {
    return `${date.getDate()} ${UZ_MONTHS[date.getMonth()]} ${date.getFullYear()}`
  }
  return new Intl.DateTimeFormat(intlLocale(locale), {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

export function formatWeddingTime(locale: Locale): string {
  return wedding.time
}

export interface CountdownValues {
  days: number
  hours: number
  minutes: number
  seconds: number
  isPast: boolean
}

export function getCountdown(targetDate: Date, now = new Date()): CountdownValues {
  const diff = targetDate.getTime() - now.getTime()
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true }
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  }
}

export const padTime = (value: number) => value.toString().padStart(2, '0')

// Gregorian dates for 农历五月初五 (Duanwu).
// Verified through 2030. TODO: refresh before 2030.
export const DUANWU_DATES = [
  '2026-06-19',
  '2027-06-09',
  '2028-05-28',
  '2029-06-16',
  '2030-06-05',
]

// Asia/Shanghai is a fixed UTC+8 offset (no DST), so simple arithmetic
// gives correct calendar dates without pulling in a timezone library.
const SHANGHAI_OFFSET_MS = 8 * 60 * 60 * 1000

function shanghaiYMD(nowMs = Date.now()) {
  return new Date(nowMs + SHANGHAI_OFFSET_MS).toISOString().slice(0, 10)
}

export function nextDuanwu(nowMs = Date.now()) {
  const today = shanghaiYMD(nowMs)
  return DUANWU_DATES.find((d) => d >= today) ?? null
}

export function isDuanwuToday(nowMs = Date.now()) {
  return DUANWU_DATES.includes(shanghaiYMD(nowMs))
}

export function msUntilDuanwu(nowMs = Date.now()) {
  const next = nextDuanwu(nowMs)
  if (!next) return null
  const [y, m, d] = next.split('-').map(Number)
  const targetUtcMs = Date.UTC(y, m - 1, d) - SHANGHAI_OFFSET_MS
  return Math.max(0, targetUtcMs - nowMs)
}

export function breakdownUntilDuanwu(nowMs = Date.now()) {
  const ms = msUntilDuanwu(nowMs)
  if (ms == null) return null
  const days = Math.floor(ms / 86_400_000)
  const hours = Math.floor((ms % 86_400_000) / 3_600_000)
  const minutes = Math.floor((ms % 3_600_000) / 60_000)
  return { days, hours, minutes }
}

if (import.meta.env?.DEV) {
  const toUtcMs = (ymd) => {
    const [y, m, d] = ymd.split('-').map(Number)
    return Date.UTC(y, m - 1, d)
  }
  const last = DUANWU_DATES[DUANWU_DATES.length - 1]
  const monthsLeft = (toUtcMs(last) - toUtcMs(shanghaiYMD())) / (30 * 86_400_000)
  if (monthsLeft < 18) {
    console.warn(`[duanwuDates] Last hardcoded date ${last} is within 18 months — refresh DUANWU_DATES.`)
  }
}

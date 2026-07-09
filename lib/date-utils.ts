/**
 * Format a date to MM/DD/YYYY format using UTC
 */
export function formatDateUTC(date: Date | string | null | undefined): string {
  if (!date) return '—'
  
  const d = typeof date === 'string' ? new Date(date) : date
  
  // Ensure we're working with UTC
  const month = String(d.getUTCMonth() + 1).padStart(2, '0')
  const day = String(d.getUTCDate()).padStart(2, '0')
  const year = d.getUTCFullYear()
  
  return `${month}/${day}/${year}`
}

/**
 * Get today's date in UTC (midnight UTC)
 */
export function getTodayUTC(): Date {
  const now = new Date()
  return new Date(Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate()
  ))
}

/**
 * Parse a date input string (YYYY-MM-DD) to UTC Date
 */
export function parseDateInputToUTC(dateString: string): Date {
  const [year, month, day] = dateString.split('-')
  return new Date(Date.UTC(
    parseInt(year),
    parseInt(month) - 1,
    parseInt(day)
  ))
}

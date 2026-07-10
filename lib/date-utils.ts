/**
 * Format a date to MM/DD/YYYY format using local timezone
 */
export function formatDateUTC(date: Date | string | null | undefined): string {
  if (!date) return '—'
  
  const d = typeof date === 'string' ? new Date(date) : date
  
  // Use local timezone
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const year = d.getFullYear()
  
  return `${month}/${day}/${year}`
}

/**
 * Get today's date in local timezone (midnight local)
 */
export function getTodayUTC(): Date {
  const now = new Date()
  return new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  )
}

/**
 * Parse a date input string (YYYY-MM-DD) to local Date
 */
export function parseDateInputToUTC(dateString: string): Date {
  const [year, month, day] = dateString.split('-')
  return new Date(
    parseInt(year),
    parseInt(month) - 1,
    parseInt(day)
  )
}

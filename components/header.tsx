'use client'

import { Button } from '@/components/ui/button'

export default function Header({
  onToggleStats,
  showStats,
  onNewJob,
}: {
  onToggleStats: () => void
  showStats: boolean
  onNewJob: () => void
}) {
  return (
    <header className="bg-blue-600 px-4 md:px-8 py-3 md:py-4 shadow-md">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-4">
        <h1 className="text-lg md:text-2xl font-bold text-white whitespace-nowrap">APL Job Tracker Pro</h1>
        <div className="flex flex-wrap gap-2 md:gap-4">
          <Button
            onClick={onNewJob}
            className="bg-white text-black hover:bg-gray-100 text-sm md:text-base py-2 md:py-4 px-4 md:px-6"
            size="sm"
          >
            + Job
          </Button>
          <Button
            onClick={onToggleStats}
            className={`${
              showStats
                ? 'bg-green-500 hover:bg-green-600'
                : 'bg-gray-400 hover:bg-gray-500'
            } text-white text-sm md:text-base py-2 md:py-4 px-4 md:px-6`}
            size="sm"
          >
            {showStats ? '📊' : '📊'}
          </Button>
        </div>
      </div>
    </header>
  )
}

'use client'

import { Button } from '@/components/ui/button'
import { Download } from 'lucide-react'

export default function Header({
  onToggleStats,
  showStats,
  onNewJob,
  onExportPDF,
}: {
  onToggleStats: () => void
  showStats: boolean
  onNewJob: () => void
  onExportPDF: () => void
}) {
  return (
    <header className="bg-blue-600 px-4 md:px-8 py-3 md:py-4 shadow-md">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-4">
        <h1 className="text-lg md:text-2xl font-bold text-white whitespace-nowrap">APL Job Tracker Pro</h1>
        <div className="flex flex-wrap gap-2 md:gap-4">
          <Button
            onClick={onNewJob}
            className="bg-white text-black hover:bg-gray-100 text-xs md:text-sm py-1 md:py-2 px-2 md:px-3"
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
            } text-white text-xs md:text-sm py-1 md:py-2 px-2 md:px-3`}
            size="sm"
          >
            {showStats ? '📊' : '📊'}
          </Button>
          <Button 
            onClick={onExportPDF}
            className="bg-orange-500 hover:bg-orange-600 text-white text-xs md:text-sm py-1 md:py-2 px-2 md:px-3" 
            size="sm"
          >
            <Download className="h-3 md:h-4 w-3 md:w-4 md:mr-1" />
            <span className="hidden md:inline">Export All</span>
            <span className="md:hidden">Export</span>
          </Button>
        </div>
      </div>
    </header>
  )
}

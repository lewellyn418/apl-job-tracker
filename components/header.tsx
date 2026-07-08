'use client'

import { Button } from '@/components/ui/button'
import { Download, Eye, Settings } from 'lucide-react'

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
    <header className="bg-blue-600 px-8 py-4 shadow-md">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">APL Job Tracker Pro</h1>
        <div className="flex gap-4">
          <Button
            onClick={onNewJob}
            className="bg-white text-black hover:bg-gray-100"
            size="sm"
          >
            + New Job
          </Button>
          <Button
            onClick={onToggleStats}
            className={`${
              showStats
                ? 'bg-green-500 hover:bg-green-600'
                : 'bg-gray-400 hover:bg-gray-500'
            } text-white`}
            size="sm"
          >
            {showStats ? '📊 Hide Stats' : '📊 Show Stats'}
          </Button>
          <Button className="bg-purple-600 hover:bg-purple-700 text-white" size="sm">
            Maintenance
          </Button>
          <Button className="bg-orange-500 hover:bg-orange-600 text-white" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export All
          </Button>
        </div>
      </div>
    </header>
  )
}

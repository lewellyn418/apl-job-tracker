'use client'

import { useEffect, useState } from 'react'
import { getJobs, getJobStats } from '@/app/actions/jobs'
import { Button } from '@/components/ui/button'
import Header from '@/components/header'
import StatsCards from '@/components/stats-cards'
import ChartsSection from '@/components/charts-section'
import FiltersSection from '@/components/filters-section'
import JobsTable from '@/components/jobs-table'
import NewJobModal from '@/components/new-job-modal'

export default function Dashboard({ initialJobs, initialStats }) {
  const [jobs, setJobs] = useState(initialJobs || [])
  const [stats, setStats] = useState(initialStats || {})
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All Statuses')
  const [priority, setPriority] = useState('All Priorities')
  const [sortBy, setSortBy] = useState('Newest First')
  const [showStats, setShowStats] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    const loadJobs = async () => {
      const filteredJobs = await getJobs(search, status, priority, sortBy)
      const newStats = await getJobStats()
      setJobs(filteredJobs)
      setStats(newStats)
    }

    loadJobs()
  }, [search, status, priority, sortBy])

  const handleJobCreated = async () => {
    const filteredJobs = await getJobs(search, status, priority, sortBy)
    const newStats = await getJobStats()
    setJobs(filteredJobs)
    setStats(newStats)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        onToggleStats={() => setShowStats(!showStats)}
        showStats={showStats}
        onNewJob={() => setIsModalOpen(true)}
      />

      <NewJobModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onJobCreated={handleJobCreated}
      />

      {showStats && (
        <>
          <StatsCards stats={stats} />
          <ChartsSection stats={stats} />
        </>
      )}

      <div className="px-8 py-6">
        <FiltersSection
          search={search}
          onSearchChange={setSearch}
          status={status}
          onStatusChange={setStatus}
          priority={priority}
          onPriorityChange={setPriority}
          sortBy={sortBy}
          onSortByChange={setSortBy}
        />

        <JobsTable jobs={jobs} count={stats.totalJobs || 0} />
      </div>
    </div>
  )
}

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
import EditJobModal from '@/components/edit-job-modal'


export default function Dashboard({ initialJobs, initialStats }) {
  const [jobs, setJobs] = useState(initialJobs || [])
  const [stats, setStats] = useState(initialStats || {})
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All Statuses')
  const [priority, setPriority] = useState('All Priorities')
  const [sortBy, setSortBy] = useState('Newest First')
  const [showStats, setShowStats] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [editingJob, setEditingJob] = useState<any>(null)
  const [activeTab, setActiveTab] = useState<'active' | 'maintenance'>('active')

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

  const handleDataUpdated = async () => {
    const allJobs = await getJobs()
    const newStats = await getJobStats()
    setJobs(allJobs)
    setStats(newStats)
  }

  const handleEditJob = (job: any) => {
    setEditingJob(job)
    setIsEditModalOpen(true)
  }

  const handleEditModalClose = () => {
    setIsEditModalOpen(false)
    setEditingJob(null)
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

      <EditJobModal
        isOpen={isEditModalOpen}
        onClose={handleEditModalClose}
        job={editingJob}
        onJobUpdated={handleDataUpdated}
      />

      <div id="export-content" className="bg-gray-50">
        {showStats && (
          <>
            <StatsCards stats={stats} />
            <ChartsSection stats={stats} />
          </>
        )}

        <div className="px-4 md:px-8 py-4 md:py-6">
        <div className="flex flex-wrap gap-1 md:gap-2 mb-4 md:mb-6">
          <Button
            onClick={() => setActiveTab('active')}
            className={`px-3 md:px-6 py-1 md:py-2 text-sm md:text-base font-medium rounded-lg transition-colors ${
              activeTab === 'active'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-black hover:bg-gray-300'
            }`}
          >
            Active
          </Button>
          <Button
            onClick={() => setActiveTab('maintenance')}
            className={`px-3 md:px-6 py-1 md:py-2 text-sm md:text-base font-medium rounded-lg transition-colors ${
              activeTab === 'maintenance'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-black hover:bg-gray-300'
            }`}
          >
            Maint
          </Button>
        </div>

        {activeTab === 'active' ? (
          <>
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
            <JobsTable
              jobs={jobs.filter((j) => j.status !== 'Completed')}
              count={stats.totalJobs - stats.completedJobs || 0}
              isMaintenance={false}
              onDataUpdated={handleDataUpdated}
              onEdit={handleEditJob}
            />
          </>
        ) : (
          <JobsTable
            jobs={jobs.filter((j) => j.status === 'Completed')}
            count={stats.completedJobs || 0}
            isMaintenance={true}
            onDataUpdated={handleDataUpdated}
            onEdit={handleEditJob}
          />
        )}
        </div>
      </div>
    </div>
  )
}

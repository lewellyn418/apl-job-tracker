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
import html2pdf from 'html2pdf.js'

export default function Dashboard({ initialJobs, initialStats }) {
  const [jobs, setJobs] = useState(initialJobs || [])
  const [stats, setStats] = useState(initialStats || {})
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All Statuses')
  const [priority, setPriority] = useState('All Priorities')
  const [sortBy, setSortBy] = useState('Newest First')
  const [showStats, setShowStats] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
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

  const handleExportPDF = async () => {
    const element = document.getElementById('export-content')
    if (!element) return

    const opt = {
      margin: 10,
      filename: 'APL_Job_Tracker_Export.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { orientation: 'landscape', unit: 'mm', format: 'a4' },
    }

    html2pdf().set(opt).from(element).save()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        onToggleStats={() => setShowStats(!showStats)}
        showStats={showStats}
        onNewJob={() => setIsModalOpen(true)}
        onExportPDF={handleExportPDF}
      />

      <NewJobModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onJobCreated={handleJobCreated}
      />

      <div id="export-content" className="bg-gray-50">
        {showStats && (
          <>
            <StatsCards stats={stats} />
            <ChartsSection stats={stats} />
          </>
        )}

        <div className="px-8 py-6">
        <div className="flex gap-2 mb-6">
          <Button
            onClick={() => setActiveTab('active')}
            className={`px-6 py-2 font-medium rounded-lg transition-colors ${
              activeTab === 'active'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-black hover:bg-gray-300'
            }`}
          >
            Active Jobs
          </Button>
          <Button
            onClick={() => setActiveTab('maintenance')}
            className={`px-6 py-2 font-medium rounded-lg transition-colors ${
              activeTab === 'maintenance'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-black hover:bg-gray-300'
            }`}
          >
            Maintenance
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
            />
          </>
        ) : (
          <JobsTable
            jobs={jobs.filter((j) => j.status === 'Completed')}
            count={stats.completedJobs || 0}
          />
        )}
        </div>
      </div>
    </div>
  )
}

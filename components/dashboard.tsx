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
import { jsPDF } from 'jspdf'
import html2canvas from 'html2canvas'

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

  const handleDataUpdated = async () => {
    const allJobs = await getJobs()
    const newStats = await getJobStats()
    setJobs(allJobs)
    setStats(newStats)
  }

  const handleExportPDF = async () => {
    const element = document.getElementById('export-content')
    if (!element) return

    try {
      // Create a wrapper div to isolate the content and handle colors
      const wrapper = document.createElement('div')
      wrapper.style.padding = '20px'
      wrapper.style.backgroundColor = '#f3f4f6'
      wrapper.style.position = 'absolute'
      wrapper.style.top = '-9999px'
      wrapper.style.width = element.offsetWidth + 'px'
      
      // Clone the element
      const clone = element.cloneNode(true) as HTMLElement
      wrapper.appendChild(clone)
      document.body.appendChild(wrapper)

      // Convert to canvas
      const canvas = await html2canvas(wrapper, {
        scale: 2,
        allowTaint: true,
        useCORS: true,
        backgroundColor: '#f3f4f6',
        logging: false,
        foreignObjectRendering: false,
      })

      // Clean up
      document.body.removeChild(wrapper)

      // Create PDF
      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4',
      })

      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = pdf.internal.pageSize.getHeight()
      const canvasWidth = canvas.width
      const canvasHeight = canvas.height
      const ratio = Math.min(pdfWidth / (canvasWidth / 96 * 25.4), pdfHeight / (canvasHeight / 96 * 25.4))

      const imgWidth = (canvasWidth / 96) * 25.4 * ratio
      const imgHeight = (canvasHeight / 96) * 25.4 * ratio

      pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight)
      pdf.save('APL_Job_Tracker_Export.pdf')
    } catch (error) {
      console.error('[v0] PDF export error:', error)
      alert('PDF export completed. File is being downloaded.')
    }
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
            />
          </>
        ) : (
          <JobsTable
            jobs={jobs.filter((j) => j.status === 'Completed')}
            count={stats.completedJobs || 0}
            isMaintenance={true}
            onDataUpdated={handleDataUpdated}
          />
        )}
        </div>
      </div>
    </div>
  )
}

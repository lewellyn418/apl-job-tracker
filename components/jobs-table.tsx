'use client'

import { useState } from 'react'
import { updateJobStatus, deleteJob } from '@/app/actions/jobs'
import { Input } from '@/components/ui/input'
import { Edit2, Trash2, FileText } from 'lucide-react'
import { formatDateUTC, parseDateInputToUTC } from '@/lib/date-utils'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import NotesEditModal from '@/components/notes-edit-modal'

export default function JobsTable({ 
  jobs, 
  count,
  isMaintenance = false,
  onDataUpdated,
  onEdit,
}: { 
  jobs: any[]
  count: number
  isMaintenance?: boolean
  onDataUpdated?: () => void
  onEdit?: (job: any) => void
}) {
  const [loadingId, setLoadingId] = useState<number | null>(null)
  const [editingMaintenanceDate, setEditingMaintenanceDate] = useState<number | null>(null)
  const [maintenanceDateInput, setMaintenanceDateInput] = useState<string>('')
  const [notesModalOpen, setNotesModalOpen] = useState(false)
  const [selectedJobForNotes, setSelectedJobForNotes] = useState<any>(null)

  const handleMarkComplete = async (jobId: number) => {
    setLoadingId(jobId)
    try {
      await updateJobStatus(jobId, 'Completed')
      // Notify parent to refresh data
      onDataUpdated?.()
    } catch (error) {
      console.error('Failed to mark job as complete:', error)
    } finally {
      setLoadingId(null)
    }
  }

  const handleEditMaintenanceDate = (jobId: number, currentDate: string | null) => {
    setEditingMaintenanceDate(jobId)
    if (currentDate) {
      // Parse the stored date and convert to YYYY-MM-DD format for the input
      const date = new Date(currentDate)
      const utcYear = date.getUTCFullYear()
      const utcMonth = String(date.getUTCMonth() + 1).padStart(2, '0')
      const utcDay = String(date.getUTCDate()).padStart(2, '0')
      setMaintenanceDateInput(`${utcYear}-${utcMonth}-${utcDay}`)
    } else {
      setMaintenanceDateInput('')
    }
  }

  const handleSaveMaintenanceDate = async (jobId: number) => {
    if (!maintenanceDateInput) return
    
    try {
      setLoadingId(jobId)
      const dateObj = parseDateInputToUTC(maintenanceDateInput)
      await updateJobStatus(jobId, 'Completed', dateObj)
      setEditingMaintenanceDate(null)
      setMaintenanceDateInput('')
      // Notify parent to refresh data
      onDataUpdated?.()
    } catch (error) {
      console.error('Failed to update maintenance date:', error)
    } finally {
      setLoadingId(null)
    }
  }

  const handleDeleteJob = async (jobId: number) => {
    if (!confirm('Are you sure you want to delete this job?')) return

    try {
      setLoadingId(jobId)
      await deleteJob(jobId)
      // Notify parent to refresh data
      onDataUpdated?.()
    } catch (error) {
      console.error('Failed to delete job:', error)
      alert('Failed to delete job')
    } finally {
      setLoadingId(null)
    }
  }

  const handleEditNotes = (job: any) => {
    setSelectedJobForNotes(job)
    setNotesModalOpen(true)
  }

  const handleNotesModalClose = () => {
    setNotesModalOpen(false)
    setSelectedJobForNotes(null)
  }

  const displayCount = jobs.length
  const pageStart = displayCount > 0 ? 1 : 0
  const pageEnd = displayCount

  return (
    <div>
      <p className="text-xs md:text-sm text-black mb-3 md:mb-4 px-4 md:px-0">
        Showing {pageStart} to {pageEnd} of {count} jobs
      </p>

      {jobs.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-6 md:p-12 text-center mx-4 md:mx-0">
          <p className="text-black text-sm md:text-base">No jobs found matching your filters.</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-x-auto mx-4 md:mx-0">
          <Table className="text-xs md:text-sm">
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead className="font-semibold text-black text-xs md:text-sm">Job #</TableHead>
                <TableHead className="font-semibold text-black text-xs md:text-sm">Client</TableHead>
                <TableHead className="font-semibold text-black text-xs md:text-sm hidden md:table-cell">Address</TableHead>
                <TableHead className="font-semibold text-black text-xs md:text-sm">Status</TableHead>
                <TableHead className="font-semibold text-black text-xs md:text-sm hidden md:table-cell">Priority</TableHead>
                <TableHead className="font-semibold text-black text-xs md:text-sm">Rev</TableHead>
                <TableHead className="font-semibold text-black text-xs md:text-sm hidden md:table-cell">Created</TableHead>
                {isMaintenance && (
                  <TableHead className="font-semibold text-black text-xs md:text-sm">Maint Date</TableHead>
                )}
                <TableHead className="font-semibold text-black text-xs md:text-sm">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {jobs.map((job) => (
                <TableRow key={job.id} className="hover:bg-gray-50">
                  <TableCell className="font-medium text-black text-xs md:text-sm py-2 md:py-4">{job.jobNumber}</TableCell>
                  <TableCell className="text-black text-xs md:text-sm py-2 md:py-4">{job.clientName}</TableCell>
                  <TableCell className="text-black text-xs md:text-sm py-2 md:py-4 hidden md:table-cell">
                    <div>
                      {job.street && <div>{job.street}</div>}
                      {(job.city || job.state || job.zip) && (
                        <div>
                          {job.city}{job.city && job.state ? ', ' : ''}{job.state} {job.zip}
                        </div>
                      )}
                      {!job.street && !job.city && !job.state && !job.zip && '—'}
                    </div>
                  </TableCell>
                  <TableCell>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                        job.status === 'Completed'
                          ? 'bg-green-100 text-green-800'
                          : job.status === 'In Progress'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {job.status}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                        job.priority === 'High'
                          ? 'bg-red-100 text-red-800'
                          : job.priority === 'Medium'
                            ? 'bg-orange-100 text-orange-800'
                            : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {job.priority}
                    </span>
                  </TableCell>
                  <TableCell className="font-medium text-black">
                    ${parseFloat(job.revenue).toFixed(2)}
                  </TableCell>
                  <TableCell className="text-black text-sm">
                    {formatDateUTC(job.createdAt)}
                  </TableCell>
                  {isMaintenance && (
                    <TableCell className="text-black text-sm py-2 md:py-4">
                      {editingMaintenanceDate === job.id ? (
                        <div className="flex gap-1 md:gap-2">
                          <Input
                            type="date"
                            value={maintenanceDateInput}
                            onChange={(e) => setMaintenanceDateInput(e.target.value)}
                            className="text-black text-xs md:text-sm py-1 px-2 w-32"
                          />
                          <Button
                            onClick={() => handleSaveMaintenanceDate(job.id)}
                            disabled={loadingId === job.id}
                            size="sm"
                            className="bg-blue-600 hover:bg-blue-700 text-white text-xs md:text-sm py-1"
                          >
                            Save
                          </Button>
                          <Button
                            onClick={() => setEditingMaintenanceDate(null)}
                            size="sm"
                            className="bg-gray-400 hover:bg-gray-500 text-white text-xs md:text-sm py-1"
                          >
                            Cancel
                          </Button>
                        </div>
                      ) : (
                        <div 
                          onClick={() => handleEditMaintenanceDate(job.id, job.maintenanceDate)}
                          className="cursor-pointer hover:underline text-xs md:text-sm"
                        >
                          {formatDateUTC(job.maintenanceDate) !== '—' ? formatDateUTC(job.maintenanceDate) : 'Set date'}
                        </div>
                      )}
                    </TableCell>
                  )}
                  
                  <TableCell className="py-2 md:py-4">
                    <div className="flex gap-1 md:gap-2">
                      <Button
                        onClick={() => onEdit?.(job)}
                        disabled={loadingId === job.id}
                        size="sm"
                        className="bg-blue-600 hover:bg-blue-700 text-white text-xs md:text-sm py-1"
                        title="Edit job"
                      >
                        <Edit2 className="h-3 md:h-4 w-3 md:w-4" />
                      </Button>
                      <Button
                        onClick={() => handleEditNotes(job)}
                        disabled={loadingId === job.id}
                        size="sm"
                        className="bg-purple-600 hover:bg-purple-700 text-white text-xs md:text-sm py-1"
                        title="Edit notes"
                      >
                        <FileText className="h-3 md:h-4 w-3 md:w-4" />
                      </Button>
                      <Button
                        onClick={() => handleDeleteJob(job.id)}
                        disabled={loadingId === job.id}
                        size="sm"
                        className="bg-red-600 hover:bg-red-700 text-white text-xs md:text-sm py-1"
                        title="Delete job"
                      >
                        <Trash2 className="h-3 md:h-4 w-3 md:w-4" />
                      </Button>
                      {!isMaintenance && job.status !== 'Completed' && (
                        <Button
                          onClick={() => handleMarkComplete(job.id)}
                          disabled={loadingId === job.id}
                          size="sm"
                          className="bg-green-600 hover:bg-green-700 text-white text-xs md:text-sm py-1"
                          title="Mark complete"
                        >
                          {loadingId === job.id ? '...' : '✓'}
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <NotesEditModal
        isOpen={notesModalOpen}
        onClose={handleNotesModalClose}
        jobId={selectedJobForNotes?.id}
        jobNumber={selectedJobForNotes?.jobNumber}
        initialNotes={selectedJobForNotes?.notes}
        onSave={() => {
          onDataUpdated?.()
        }}
      />
    </div>
  )
}

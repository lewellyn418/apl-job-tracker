'use client'

import { useState } from 'react'
import { updateJobStatus } from '@/app/actions/jobs'
import { Input } from '@/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'

export default function JobsTable({ 
  jobs, 
  count,
  isMaintenance = false,
  onDataUpdated,
}: { 
  jobs: any[]
  count: number
  isMaintenance?: boolean
  onDataUpdated?: () => void
}) {
  const [loadingId, setLoadingId] = useState<number | null>(null)
  const [editingMaintenanceDate, setEditingMaintenanceDate] = useState<number | null>(null)
  const [maintenanceDateInput, setMaintenanceDateInput] = useState<string>('')

  const handleMarkComplete = async (jobId: number) => {
    setLoadingId(jobId)
    try {
      await updateJobStatus(jobId, 'Completed')
    } catch (error) {
      console.error('Failed to mark job as complete:', error)
    } finally {
      setLoadingId(null)
    }
  }

  const handleEditMaintenanceDate = (jobId: number, currentDate: string | null) => {
    setEditingMaintenanceDate(jobId)
    if (currentDate) {
      const date = new Date(currentDate)
      setMaintenanceDateInput(date.toISOString().split('T')[0])
    } else {
      setMaintenanceDateInput('')
    }
  }

  const handleSaveMaintenanceDate = async (jobId: number) => {
    if (!maintenanceDateInput) return
    
    try {
      setLoadingId(jobId)
      const dateObj = new Date(maintenanceDateInput + 'T00:00:00Z')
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
                  <TableHead className="font-semibold text-black">Maintenance Date</TableHead>
                )}
                {!isMaintenance && (
                  <TableHead className="font-semibold text-black">Actions</TableHead>
                )}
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
                    {new Date(job.createdAt).toLocaleDateString()}
                  </TableCell>
                  {isMaintenance ? (
                    <TableCell className="text-black text-sm">
                      {editingMaintenanceDate === job.id ? (
                        <div className="flex gap-2">
                          <Input
                            type="date"
                            value={maintenanceDateInput}
                            onChange={(e) => setMaintenanceDateInput(e.target.value)}
                            className="text-black w-32"
                          />
                          <Button
                            onClick={() => handleSaveMaintenanceDate(job.id)}
                            disabled={loadingId === job.id}
                            size="sm"
                            className="bg-blue-600 hover:bg-blue-700 text-white"
                          >
                            Save
                          </Button>
                          <Button
                            onClick={() => setEditingMaintenanceDate(null)}
                            size="sm"
                            className="bg-gray-400 hover:bg-gray-500 text-white"
                          >
                            Cancel
                          </Button>
                        </div>
                      ) : (
                        <div 
                          onClick={() => handleEditMaintenanceDate(job.id, job.maintenanceDate)}
                          className="cursor-pointer hover:underline"
                        >
                          {job.maintenanceDate
                            ? new Date(job.maintenanceDate).toLocaleDateString()
                            : 'Click to set date'}
                        </div>
                      )}
                    </TableCell>
                  ) : (
                    <TableCell>
                      {job.status !== 'Completed' && (
                        <Button
                          onClick={() => handleMarkComplete(job.id)}
                          disabled={loadingId === job.id}
                          size="sm"
                          className="bg-green-600 hover:bg-green-700 text-white"
                        >
                          {loadingId === job.id ? 'Marking...' : 'Mark Complete'}
                        </Button>
                      )}
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  )
}

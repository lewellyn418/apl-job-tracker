'use client'

import { useState, useEffect } from 'react'
import { updateJob } from '@/app/actions/jobs'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export default function EditJobModal({
  isOpen,
  onClose,
  job,
  onJobUpdated,
}: {
  isOpen: boolean
  onClose: () => void
  job: any
  onJobUpdated?: () => void
}) {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    jobNumber: '',
    clientName: '',
    street: '',
    city: '',
    state: '',
    zip: '',
    status: 'In Progress',
    priority: 'Medium',
    revenue: '',
    startDate: '',
    finishDate: '',
    notes: '',
  })

  // Update form data when job prop changes
  useEffect(() => {
    if (job && isOpen) {
      const formatDate = (date: any) => {
        if (!date) return ''
        const d = new Date(date)
        const year = d.getUTCFullYear()
        const month = String(d.getUTCMonth() + 1).padStart(2, '0')
        const day = String(d.getUTCDate()).padStart(2, '0')
        return `${year}-${month}-${day}`
      }
      
      setFormData({
        jobNumber: job.jobNumber || '',
        clientName: job.clientName || '',
        street: job.street || '',
        city: job.city || '',
        state: job.state || '',
        zip: job.zip || '',
        status: job.status || 'In Progress',
        priority: job.priority || 'Medium',
        revenue: job.revenue || '',
        startDate: formatDate(job.startDate),
        finishDate: formatDate(job.finishDate),
        notes: job.notes || '',
      })
    }
  }, [job, isOpen])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.jobNumber || !formData.clientName) {
      alert('Job Number and Client Name are required')
      return
    }

    setLoading(true)
    try {
      await updateJob(job.id, {
        jobNumber: formData.jobNumber,
        clientName: formData.clientName,
        street: formData.street,
        city: formData.city,
        state: formData.state,
        zip: formData.zip,
        status: formData.status,
        priority: formData.priority,
        revenue: parseFloat(formData.revenue) || 0,
        startDate: formData.startDate,
        finishDate: formData.finishDate,
        notes: formData.notes,
      })

      onJobUpdated?.()
      onClose()
    } catch (error) {
      console.error('Failed to update job:', error)
      alert('Failed to update job')
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen || !job) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto p-4 md:p-6">
        <h2 className="text-lg md:text-2xl font-bold text-black mb-4">Edit Job</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Job Number and Client Name */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-black mb-1">
                Job Number
              </label>
              <Input
                type="text"
                value={formData.jobNumber}
                onChange={(e) =>
                  setFormData({ ...formData, jobNumber: e.target.value })
                }
                className="text-black placeholder-gray-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-black mb-1">
                Client Name
              </label>
              <Input
                type="text"
                value={formData.clientName}
                onChange={(e) =>
                  setFormData({ ...formData, clientName: e.target.value })
                }
                className="text-black placeholder-gray-400"
              />
            </div>
          </div>

          {/* Street Address */}
          <div>
            <label className="block text-sm font-medium text-black mb-1">
              Street Address
            </label>
            <Input
              type="text"
              placeholder="e.g., 123 Main St"
              value={formData.street}
              onChange={(e) =>
                setFormData({ ...formData, street: e.target.value })
              }
              className="text-black placeholder-gray-400"
            />
          </div>

          {/* City, State, Zip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="col-span-2 md:col-span-2">
              <label className="block text-sm font-medium text-black mb-1">
                City
              </label>
              <Input
                type="text"
                placeholder="e.g., Springfield"
                value={formData.city}
                onChange={(e) =>
                  setFormData({ ...formData, city: e.target.value })
                }
                className="text-black placeholder-gray-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-black mb-1">
                State
              </label>
              <Input
                type="text"
                placeholder="e.g., IL"
                maxLength="2"
                value={formData.state}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    state: e.target.value.toUpperCase(),
                  })
                }
                className="text-black placeholder-gray-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-black mb-1">
                Zip Code
              </label>
              <Input
                type="text"
                placeholder="e.g., 62701"
                value={formData.zip}
                onChange={(e) =>
                  setFormData({ ...formData, zip: e.target.value })
                }
                className="text-black placeholder-gray-400"
              />
            </div>
          </div>

          {/* Status and Priority */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-black mb-1">
                Status
              </label>
              <Select value={formData.status} onValueChange={(value) =>
                setFormData({ ...formData, status: value })
              }>
                <SelectTrigger className="text-black">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="In Progress">In Progress</SelectItem>
                  <SelectItem value="Completed">Completed</SelectItem>
                  <SelectItem value="On Hold">On Hold</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-black mb-1">
                Priority
              </label>
              <Select value={formData.priority} onValueChange={(value) =>
                setFormData({ ...formData, priority: value })
              }>
                <SelectTrigger className="text-black">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Low">Low</SelectItem>
                  <SelectItem value="Medium">Medium</SelectItem>
                  <SelectItem value="High">High</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-black mb-1">
                Revenue
              </label>
              <Input
                type="number"
                placeholder="e.g., 1500"
                value={formData.revenue}
                onChange={(e) =>
                  setFormData({ ...formData, revenue: e.target.value })
                }
                className="text-black placeholder-gray-400"
              />
            </div>
          </div>

          {/* Job Details Section */}
          <div className="border-t pt-4 mt-4">
            <h3 className="text-lg font-semibold text-black mb-4">Job Details</h3>
            
            {/* Start Date and Finish Date - Two columns */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              {/* Start Date */}
              <div>
                <label className="block text-sm font-medium text-black mb-1 flex items-center gap-2">
                  <span>📅</span> Start Date
                </label>
                <Input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) =>
                    setFormData({ ...formData, startDate: e.target.value })
                  }
                  className="text-black"
                />
              </div>

              {/* Finish Date */}
              <div>
                <label className="block text-sm font-medium text-black mb-1 flex items-center gap-2">
                  <span>📅</span> Finish Date
                </label>
                <Input
                  type="date"
                  value={formData.finishDate}
                  onChange={(e) =>
                    setFormData({ ...formData, finishDate: e.target.value })
                  }
                  className="text-black"
                />
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium text-black mb-1">
                Notes
              </label>
              <textarea
                placeholder="Add any additional notes about this job..."
                value={formData.notes}
                onChange={(e) =>
                  setFormData({ ...formData, notes: e.target.value })
                }
                rows={3}
                className="w-full px-3 py-2 text-black placeholder-gray-400 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-2 justify-end pt-4 border-t">
            <Button
              onClick={onClose}
              className="bg-gray-400 hover:bg-gray-500 text-white"
              type="button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              {loading ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

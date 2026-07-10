'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { createJob } from '@/app/actions/jobs'

interface NewJobModalProps {
  isOpen: boolean
  onClose: () => void
  onJobCreated: () => void
}

export default function NewJobModal({
  isOpen,
  onClose,
  onJobCreated,
}: NewJobModalProps) {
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
    fenceType: '',
    linerFeet: '',
    startDate: '',
    finishDate: '',
    notes: '',
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      await createJob({
        jobNumber: formData.jobNumber,
        clientName: formData.clientName,
        street: formData.street,
        city: formData.city,
        state: formData.state,
        zip: formData.zip,
        status: formData.status,
        priority: formData.priority,
        revenue: parseFloat(formData.revenue) || 0,
        fenceType: formData.fenceType,
        linerFeet: formData.linerFeet ? parseFloat(formData.linerFeet) : null,
        startDate: formData.startDate ? new Date(formData.startDate) : null,
        finishDate: formData.finishDate ? new Date(formData.finishDate) : null,
        notes: formData.notes,
      })

      // Reset form
      setFormData({
        jobNumber: '',
        clientName: '',
        street: '',
        city: '',
        state: '',
        zip: '',
        status: 'In Progress',
        priority: 'Medium',
        revenue: '',
        fenceType: '',
        linerFeet: '',
        startDate: '',
        finishDate: '',
        notes: '',
      })

      onJobCreated()
      onClose()
    } catch (error) {
      console.error('Error creating job:', error)
    } finally {
      setIsLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <h2 className="text-2xl font-bold text-black mb-6">New Job</h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          {/* Job Number and Client Name */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-black mb-1">
                Job Number *
              </label>
              <Input
                type="text"
                placeholder="e.g., APL-001"
                value={formData.jobNumber}
                onChange={(e) =>
                  setFormData({ ...formData, jobNumber: e.target.value })
                }
                required
                className="text-black placeholder-gray-400 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-black mb-1">
                Client Name *
              </label>
              <Input
                type="text"
                placeholder="e.g., John Smith"
                value={formData.clientName}
                onChange={(e) =>
                  setFormData({ ...formData, clientName: e.target.value })
                }
                required
                className="text-black placeholder-gray-400 text-sm"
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
              className="text-black placeholder-gray-400 text-sm"
            />
          </div>

          {/* City, State, Zip */}
          <div className="grid grid-cols-3 gap-3">
            <div>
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
                className="text-black placeholder-gray-400 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-black mb-1">
                State
              </label>
              <Input
                type="text"
                placeholder="e.g., IL"
                value={formData.state}
                onChange={(e) =>
                  setFormData({ ...formData, state: e.target.value })
                }
                className="text-black placeholder-gray-400 text-sm"
                maxLength={2}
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
                className="text-black placeholder-gray-400 text-sm"
              />
            </div>
          </div>

          {/* Status, Priority, Revenue */}
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-sm font-medium text-black mb-1">
                Status
              </label>
              <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                <SelectTrigger className="text-black text-sm">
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
              <Select value={formData.priority} onValueChange={(value) => setFormData({ ...formData, priority: value })}>
                <SelectTrigger className="text-black text-sm">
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
                step="0.01"
                className="text-black placeholder-gray-400 text-sm"
              />
            </div>
          </div>

          {/* Job Details Section */}
          <div className="border-t pt-3 mt-3 col-span-full">
            <h3 className="text-base font-semibold text-black mb-2">Job Details</h3>
            
            {/* Start Date and Finish Date - Two columns */}
            <div className="grid grid-cols-2 gap-3 mb-2">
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

          {/* Fence Specifications Section */}
          <div className="border-t pt-3 mt-3">
            <h3 className="text-base font-semibold text-black mb-2">Fence Specifications</h3>
            
            {/* Fence Type and Liner Feet - Two columns */}
            <div className="grid grid-cols-2 gap-3">
              {/* Fence Type */}
              <div>
                <label className="block text-sm font-medium text-black mb-1">
                  Fence Type
                </label>
                <Input
                  type="text"
                  placeholder="e.g., Wood, Vinyl, Chain Link, Aluminum"
                  value={formData.fenceType}
                  onChange={(e) =>
                    setFormData({ ...formData, fenceType: e.target.value })
                  }
                  className="text-black placeholder-gray-400"
                />
              </div>

              {/* Liner Feet */}
              <div>
                <label className="block text-sm font-medium text-black mb-1">
                  Liner Feet
                </label>
                <Input
                  type="number"
                  placeholder="0"
                  value={formData.linerFeet}
                  onChange={(e) =>
                    setFormData({ ...formData, linerFeet: e.target.value })
                  }
                  step="0.01"
                  min="0"
                  className="text-black placeholder-gray-400"
                />
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-2 justify-end pt-3 border-t mt-3">
            <Button
              type="button"
              onClick={onClose}
              className="bg-gray-300 hover:bg-gray-400 text-black text-sm py-1 px-3"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className="bg-blue-500 hover:bg-blue-600 text-white text-sm py-1 px-3"
            >
              {isLoading ? 'Creating...' : 'Create Job'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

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
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-8 w-96">
        <h2 className="text-2xl font-bold text-black mb-6">New Job</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Job Number */}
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
              className="text-black placeholder-gray-400"
            />
          </div>

          {/* Client Name */}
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
              className="text-black placeholder-gray-400"
            />
          </div>

          {/* Street */}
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

          {/* City */}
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
              className="text-black placeholder-gray-400"
            />
          </div>

          {/* State and Zip - Two columns */}
          <div className="grid grid-cols-2 gap-3">
            {/* State */}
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
                  setFormData({ ...formData, state: e.target.value.toUpperCase() })
                }
                className="text-black placeholder-gray-400"
              />
            </div>

            {/* Zip */}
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

          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-black mb-1">
              Status
            </label>
            <Select
              value={formData.status}
              onValueChange={(value) =>
                setFormData({ ...formData, status: value })
              }
            >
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

          {/* Priority */}
          <div>
            <label className="block text-sm font-medium text-black mb-1">
              Priority
            </label>
            <Select
              value={formData.priority}
              onValueChange={(value) =>
                setFormData({ ...formData, priority: value })
              }
            >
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

          {/* Revenue */}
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
              className="text-black placeholder-gray-400"
            />
          </div>

          {/* Job Details Section */}
          <div className="border-t pt-4 mt-4 col-span-full">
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

          {/* Fence Specifications Section */}
          <div className="border-t pt-4 mt-4">
            <h3 className="text-lg font-semibold text-black mb-4">Fence Specifications</h3>
            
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
          <div className="flex gap-3 mt-6">
            <Button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-300 hover:bg-gray-400 text-black"
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
              disabled={isLoading}
            >
              {isLoading ? 'Creating...' : 'Create Job'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

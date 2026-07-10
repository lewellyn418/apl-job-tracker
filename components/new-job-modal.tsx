'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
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
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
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
      })

      // Reset form only on success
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
      })

      onJobCreated()
      onClose()
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create job'
      setError(errorMessage)
      console.error('Error creating job:', err)
    } finally {
      setIsLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-8 w-96">
        <h2 className="text-2xl font-bold text-black mb-6">New Job</h2>

        {error && (
          <div className="mb-4 p-2 bg-red-100 border border-red-400 text-red-700 text-sm rounded">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Job Number */}
          <div>
            <label className="block text-sm font-medium text-black mb-1">
              Job Number *
            </label>
            <input
              type="text"
              placeholder="e.g., APL-001"
              value={formData.jobNumber}
              onChange={(e) =>
                setFormData({ ...formData, jobNumber: e.target.value })
              }
              required
              className="text-black placeholder-gray-400 h-8 w-full min-w-0 rounded-lg border border-gray-300 bg-transparent px-2.5 py-1 text-base transition-colors outline-none"
            />
          </div>

          {/* Client Name */}
          <div>
            <label className="block text-sm font-medium text-black mb-1">
              Client Name *
            </label>
            <input
              type="text"
              placeholder="e.g., John Smith"
              value={formData.clientName}
              onChange={(e) =>
                setFormData({ ...formData, clientName: e.target.value })
              }
              required
              className="text-black placeholder-gray-400 h-8 w-full min-w-0 rounded-lg border border-gray-300 bg-transparent px-2.5 py-1 text-base transition-colors outline-none"
            />
          </div>

          {/* Street */}
          <div>
            <label className="block text-sm font-medium text-black mb-1">
              Street Address
            </label>
            <input
              type="text"
              placeholder="e.g., 123 Main St"
              value={formData.street}
              onChange={(e) =>
                setFormData({ ...formData, street: e.target.value })
              }
              className="text-black placeholder-gray-400 h-8 w-full min-w-0 rounded-lg border border-gray-300 bg-transparent px-2.5 py-1 text-base transition-colors outline-none"
            />
          </div>

          {/* City */}
          <div>
            <label className="block text-sm font-medium text-black mb-1">
              City
            </label>
            <input
              type="text"
              placeholder="e.g., Springfield"
              value={formData.city}
              onChange={(e) =>
                setFormData({ ...formData, city: e.target.value })
              }
              className="text-black placeholder-gray-400 h-8 w-full min-w-0 rounded-lg border border-gray-300 bg-transparent px-2.5 py-1 text-base transition-colors outline-none"
            />
          </div>

          {/* State and Zip - Two columns */}
          <div className="grid grid-cols-2 gap-3">
            {/* State */}
            <div>
              <label className="block text-sm font-medium text-black mb-1">
                State
              </label>
              <input
                type="text"
                placeholder="e.g., IL"
                maxLength={2}
                value={formData.state}
                onChange={(e) =>
                  setFormData({ ...formData, state: e.target.value.toUpperCase() })
                }
                className="text-black placeholder-gray-400 h-8 w-full min-w-0 rounded-lg border border-gray-300 bg-transparent px-2.5 py-1 text-base transition-colors outline-none"
              />
            </div>

            {/* Zip */}
            <div>
              <label className="block text-sm font-medium text-black mb-1">
                Zip Code
              </label>
              <input
                type="text"
                placeholder="e.g., 62701"
                value={formData.zip}
                onChange={(e) =>
                  setFormData({ ...formData, zip: e.target.value })
                }
                className="text-black placeholder-gray-400 h-8 w-full min-w-0 rounded-lg border border-gray-300 bg-transparent px-2.5 py-1 text-base transition-colors outline-none"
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
            <input
              type="number"
              placeholder="e.g., 1500"
              value={formData.revenue}
              onChange={(e) =>
                setFormData({ ...formData, revenue: e.target.value })
              }
              step="0.01"
              className="text-black placeholder-gray-400 h-8 w-full min-w-0 rounded-lg border border-gray-300 bg-transparent px-2.5 py-1 text-base transition-colors outline-none"
            />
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

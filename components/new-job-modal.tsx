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
    address: '',
    status: 'In Progress',
    priority: 'Medium',
    revenue: '',
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      await createJob({
        jobNumber: formData.jobNumber,
        clientName: formData.clientName,
        address: formData.address,
        status: formData.status,
        priority: formData.priority,
        revenue: parseFloat(formData.revenue) || 0,
      })

      // Reset form
      setFormData({
        jobNumber: '',
        clientName: '',
        address: '',
        status: 'In Progress',
        priority: 'Medium',
        revenue: '',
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

          {/* Address */}
          <div>
            <label className="block text-sm font-medium text-black mb-1">
              Address
            </label>
            <Input
              type="text"
              placeholder="e.g., 123 Main St, Springfield"
              value={formData.address}
              onChange={(e) =>
                setFormData({ ...formData, address: e.target.value })
              }
              className="text-black placeholder-gray-400"
            />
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

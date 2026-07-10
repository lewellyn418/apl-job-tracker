'use client'

import { useState, useEffect } from 'react'
import { updateJobNotes } from '@/app/actions/jobs'
import { Button } from '@/components/ui/button'
import { X } from 'lucide-react'

interface NotesEditModalProps {
  isOpen: boolean
  onClose: () => void
  jobId?: number
  jobNumber?: string
  initialNotes?: string | null
  onSave?: () => void
}

export default function NotesEditModal({
  isOpen,
  onClose,
  jobId,
  jobNumber,
  initialNotes,
  onSave,
}: NotesEditModalProps) {
  const [notes, setNotes] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setNotes(initialNotes || '')
    }
  }, [isOpen, initialNotes])

  const handleSave = async () => {
    if (!jobId) return

    try {
      setIsSaving(true)
      await updateJobNotes(jobId, notes)
      onSave?.()
      onClose()
    } catch (error) {
      console.error('Failed to update notes:', error)
      alert('Failed to save notes')
    } finally {
      setIsSaving(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md mx-4">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold text-black">Edit Notes - {jobNumber}</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
            disabled={isSaving}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-4">
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Enter job notes..."
            className="w-full h-32 p-2 border border-gray-300 rounded text-black text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex gap-2 p-4 border-t justify-end">
          <Button
            onClick={onClose}
            disabled={isSaving}
            size="sm"
            className="bg-gray-300 hover:bg-gray-400 text-black"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={isSaving}
            size="sm"
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            {isSaving ? 'Saving...' : 'Save'}
          </Button>
        </div>
      </div>
    </div>
  )
}

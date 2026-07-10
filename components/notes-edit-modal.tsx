'use client'

import { useState, useEffect } from 'react'
import { updateJobNotes } from '@/app/actions/jobs'
import { Button } from '@/components/ui/button'
import { X } from 'lucide-react'

export default function NotesEditModal({
  isOpen,
  onClose,
  jobId,
  jobNumber,
  initialNotes,
  onSave,
}: {
  isOpen: boolean
  onClose: () => void
  jobId: number
  jobNumber: string
  initialNotes?: string | null
  onSave?: () => void
}) {
  const [notes, setNotes] = useState(initialNotes || '')
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setNotes(initialNotes || '')
    }
  }, [isOpen, initialNotes])

  const handleSave = async () => {
    setIsSaving(true)
    try {
      await updateJobNotes(jobId, notes)
      onSave?.()
      onClose()
    } catch (error) {
      console.error('Failed to update notes:', error)
      alert('Failed to update notes')
    } finally {
      setIsSaving(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-2xl max-h-[80vh] flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-black">Edit Notes - {jobNumber}</h2>
          <button
            onClick={onClose}
            disabled={isSaving}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Enter job notes..."
          className="flex-1 w-full p-3 border border-gray-300 rounded-lg text-black placeholder-gray-400 resize-none"
        />

        <div className="flex justify-end gap-2 mt-4">
          <Button
            onClick={onClose}
            disabled={isSaving}
            variant="outline"
            className="text-black border-gray-300"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={isSaving}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            {isSaving ? 'Saving...' : 'Save'}
          </Button>
        </div>
      </div>
    </div>
  )
}

'use client'

import { Button } from '@/components/ui/button'

interface NotesModalProps {
  isOpen: boolean
  onClose: () => void
  notes?: string | null
  jobNumber: string
}

export default function NotesModal({
  isOpen,
  onClose,
  notes,
  jobNumber,
}: NotesModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-96 max-h-96 overflow-y-auto">
        <h2 className="text-xl font-bold text-black mb-4">
          Notes for Job {jobNumber}
        </h2>

        <div className="bg-gray-50 rounded p-4 mb-6 min-h-32 max-h-48 overflow-y-auto">
          {notes ? (
            <p className="text-black text-sm whitespace-pre-wrap">{notes}</p>
          ) : (
            <p className="text-gray-500 text-sm italic">No notes for this job</p>
          )}
        </div>

        <Button
          onClick={onClose}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white"
        >
          Close
        </Button>
      </div>
    </div>
  )
}

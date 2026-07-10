'use client'

import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export default function FiltersSection({
  search,
  onSearchChange,
  status,
  onStatusChange,
  priority,
  onPriorityChange,
  sortBy,
  onSortByChange,
}: {
  search: string
  onSearchChange: (value: string) => void
  status: string
  onStatusChange: (value: string) => void
  priority: string
  onPriorityChange: (value: string) => void
  sortBy: string
  onSortByChange: (value: string) => void
}) {
  return (
    <div className="bg-white rounded-lg shadow p-3 md:p-6 mb-4 md:mb-6">
      <h3 className="text-base md:text-lg font-semibold text-black mb-3 md:mb-4">Filters & Search</h3>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-4">
        {/* Search */}
        <div>
          <label className="text-sm font-medium text-black block mb-2">
            Search
          </label>
          <Input
            placeholder="Job #, client name, or address..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full text-black placeholder-gray-400"
          />
        </div>

        {/* Status Filter */}
        <div>
          <label className="text-sm font-medium text-black block mb-2">
            Status
          </label>
          <Select value={status} onValueChange={onStatusChange}>
            <SelectTrigger className="text-black">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All Statuses">All Statuses</SelectItem>
              <SelectItem value="In Progress">In Progress</SelectItem>
              <SelectItem value="Completed">Completed</SelectItem>
              <SelectItem value="On Hold">On Hold</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Priority Filter */}
        <div>
          <label className="text-sm font-medium text-black block mb-2">
            Priority
          </label>
          <Select value={priority} onValueChange={onPriorityChange}>
            <SelectTrigger className="text-black">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All Priorities">All Priorities</SelectItem>
              <SelectItem value="Low">Low</SelectItem>
              <SelectItem value="Medium">Medium</SelectItem>
              <SelectItem value="High">High</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Sort By */}
        <div>
          <label className="text-sm font-medium text-black block mb-2">
            Sort By
          </label>
          <Select value={sortBy} onValueChange={onSortByChange}>
            <SelectTrigger className="text-black">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Newest First">Newest First</SelectItem>
              <SelectItem value="Oldest First">Oldest First</SelectItem>
              <SelectItem value="Maint Date - Newest">Maint Date - Newest</SelectItem>
              <SelectItem value="Maint Date - Oldest">Maint Date - Oldest</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  )
}

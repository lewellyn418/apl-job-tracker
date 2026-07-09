'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export default function ChartsSection({ stats }) {
  const statusData = [
    { name: 'In Progress', value: stats.statusCounts?.['In Progress'] || 0 },
    { name: 'Completed', value: stats.statusCounts?.['Completed'] || 0 },
    { name: 'On Hold', value: stats.statusCounts?.['On Hold'] || 0 },
  ]

  const priorityData = [
    { name: 'Low', value: stats.priorityCounts?.['Low'] || 0 },
    { name: 'Medium', value: stats.priorityCounts?.['Medium'] || 0 },
    { name: 'High', value: stats.priorityCounts?.['High'] || 0 },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6 px-4 md:px-8 py-4 md:py-6">
      {/* Jobs by Status */}
      <div className="bg-white rounded-lg shadow p-3 md:p-6">
        <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-3 md:mb-4">Jobs by Status</h3>
        <div className="h-48 md:h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={statusData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="value" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Jobs by Priority */}
      <div className="bg-white rounded-lg shadow p-3 md:p-6">
        <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-3 md:mb-4">Jobs by Priority</h3>
        <div className="h-48 md:h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={priorityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="value" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

'use client'

export default function StatsCards({ stats }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4 px-4 md:px-8 py-4 md:py-6">
      {/* Total Jobs */}
      <div className="bg-white rounded-lg shadow p-3 md:p-6">
        <h3 className="text-xs md:text-sm font-medium text-gray-600 mb-1 md:mb-2">Total Jobs</h3>
        <p className="text-2xl md:text-4xl font-bold text-black">{stats.totalJobs || 0}</p>
      </div>

      {/* Completed */}
      <div className="bg-white rounded-lg shadow p-3 md:p-6">
        <h3 className="text-xs md:text-sm font-medium text-gray-600 mb-1 md:mb-2">Completed</h3>
        <p className="text-2xl md:text-4xl font-bold text-green-600">
          {stats.completedJobs || 0}
        </p>
        <p className="text-xs text-gray-600 mt-1 md:mt-2">
          {stats.completionPercentage?.toFixed(0) || 0}%
        </p>
      </div>

      {/* In Progress */}
      <div className="bg-white rounded-lg shadow p-3 md:p-6">
        <h3 className="text-xs md:text-sm font-medium text-gray-600 mb-1 md:mb-2">In Progress</h3>
        <p className="text-2xl md:text-4xl font-bold text-blue-600">
          {stats.inProgressJobs || 0}
        </p>
      </div>

      {/* Total Revenue */}
      <div className="bg-white rounded-lg shadow p-3 md:p-6">
        <h3 className="text-xs md:text-sm font-medium text-gray-600 mb-1 md:mb-2">Revenue</h3>
        <p className="text-2xl md:text-4xl font-bold text-purple-600">
          ${(stats.totalRevenue || 0).toFixed(0)}
        </p>
        <p className="text-xs text-gray-600 mt-1 md:mt-2">
          Avg: ${(stats.avgRevenue || 0).toFixed(0)}
        </p>
      </div>
    </div>
  )
}

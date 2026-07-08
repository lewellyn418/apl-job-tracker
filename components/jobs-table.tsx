'use client'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

export default function JobsTable({ jobs, count }: { jobs: any[]; count: number }) {
  const displayCount = jobs.length
  const pageStart = displayCount > 0 ? 1 : 0
  const pageEnd = displayCount

  return (
    <div>
      <p className="text-sm text-black mb-4">
        Showing {pageStart} to {pageEnd} of {count} jobs
      </p>

      {jobs.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <p className="text-black">No jobs found matching your filters.</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead className="font-semibold text-black">Job #</TableHead>
                <TableHead className="font-semibold text-black">Client Name</TableHead>
                <TableHead className="font-semibold text-black">Address</TableHead>
                <TableHead className="font-semibold text-black">Status</TableHead>
                <TableHead className="font-semibold text-black">Priority</TableHead>
                <TableHead className="font-semibold text-black">Revenue</TableHead>
                <TableHead className="font-semibold text-black">Created</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {jobs.map((job) => (
                <TableRow key={job.id} className="hover:bg-gray-50">
                  <TableCell className="font-medium text-black">{job.jobNumber}</TableCell>
                  <TableCell className="text-black">{job.clientName}</TableCell>
                  <TableCell className="text-black">
                    {job.address || '—'}
                  </TableCell>
                  <TableCell>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                        job.status === 'Completed'
                          ? 'bg-green-100 text-green-800'
                          : job.status === 'In Progress'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {job.status}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                        job.priority === 'High'
                          ? 'bg-red-100 text-red-800'
                          : job.priority === 'Medium'
                            ? 'bg-orange-100 text-orange-800'
                            : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {job.priority}
                    </span>
                  </TableCell>
                  <TableCell className="font-medium">
                    ${parseFloat(job.revenue).toFixed(2)}
                  </TableCell>
                  <TableCell className="text-black text-sm">
                    {new Date(job.createdAt).toLocaleDateString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  )
}

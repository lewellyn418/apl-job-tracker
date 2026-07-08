import { db } from '@/lib/db'
import { jobs } from '@/lib/db/schema'
import { NextResponse } from 'next/server'

export async function POST() {
  try {
    const sampleJobs = [
      {
        job_number: 'APL-001',
        client_name: 'John Smith',
        address: '123 Main St, Springfield',
        status: 'Completed',
        priority: 'High',
        revenue: '1500.00',
      },
      {
        job_number: 'APL-002',
        client_name: 'Sarah Johnson',
        address: '456 Oak Ave, Portland',
        status: 'In Progress',
        priority: 'High',
        revenue: '2000.00',
      },
      {
        job_number: 'APL-003',
        client_name: 'Mike Davis',
        address: '789 Pine Rd, Seattle',
        status: 'In Progress',
        priority: 'Medium',
        revenue: '1200.00',
      },
      {
        job_number: 'APL-004',
        client_name: 'Emily Wilson',
        address: '321 Elm St, Boston',
        status: 'On Hold',
        priority: 'Low',
        revenue: '800.00',
      },
    ]

    for (const jobData of sampleJobs) {
      await db.insert(jobs).values(jobData).catch(() => {
        // Ignore duplicate key errors
      })
    }

    return NextResponse.json({ success: true, message: 'Sample data added' })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to add sample data' },
      { status: 500 }
    )
  }
}

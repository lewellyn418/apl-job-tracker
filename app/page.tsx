import { getJobs, getJobStats } from '@/app/actions/jobs'
import Dashboard from '@/components/dashboard'

export default async function Home() {
  const [jobs, stats] = await Promise.all([
    getJobs(),
    getJobStats(),
  ])

  return <Dashboard initialJobs={jobs} initialStats={stats} />
}

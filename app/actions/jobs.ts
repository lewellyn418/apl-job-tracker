'use server'

import { db } from '@/lib/db'
import { jobs } from '@/lib/db/schema'
import { eq, desc, like, and } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'

export async function getJobs(
  search?: string,
  status?: string,
  priority?: string,
  sortBy?: string
) {
  const conditions = []

  if (search) {
    conditions.push(
      like(jobs.jobNumber, `%${search}%`)
    )
  }

  if (status && status !== 'All Statuses') {
    conditions.push(eq(jobs.status, status))
  }

  if (priority && priority !== 'All Priorities') {
    conditions.push(eq(jobs.priority, priority))
  }

  let query = db.select().from(jobs)

  if (conditions.length > 0) {
    query = query.where(and(...conditions))
  }

  // Sorting
  if (sortBy === 'Maint Date - Oldest') {
    query = query.orderBy(jobs.maintenanceDate)
  } else if (sortBy === 'Maint Date - Newest') {
    query = query.orderBy(desc(jobs.maintenanceDate))
  } else if (sortBy === 'Oldest First') {
    query = query.orderBy(jobs.createdAt)
  } else {
    query = query.orderBy(desc(jobs.createdAt))
  }

  return await query
}

export async function createJob(data: {
  jobNumber: string
  clientName: string
  street?: string
  city?: string
  state?: string
  zip?: string
  status?: string
  priority?: string
  revenue?: number
  fenceType?: string
  linerFeet?: number | null
  startDate?: Date | null
  finishDate?: Date | null
  notes?: string
}) {
  const result = await db
    .insert(jobs)
    .values({
      jobNumber: data.jobNumber,
      clientName: data.clientName,
      street: data.street || null,
      city: data.city || null,
      state: data.state || null,
      zip: data.zip || null,
      status: data.status || 'In Progress',
      priority: data.priority || 'Medium',
      revenue: data.revenue ? data.revenue.toString() : '0',
      fenceType: data.fenceType || null,
      linerFeet: data.linerFeet ? data.linerFeet.toString() : null,
      startDate: data.startDate || null,
      finishDate: data.finishDate || null,
      notes: data.notes || null,
    })
    .returning()

  revalidatePath('/')
  return result[0]
}

export async function updateJob(
  id: number,
  data: Partial<{
    jobNumber: string
    clientName: string
    street: string
    city: string
    state: string
    zip: string
    status: string
    priority: string
    revenue: number
    startDate: string | Date
    finishDate: string | Date
    notes: string
  }>
) {
  const updateData: any = {
    ...data,
    updatedAt: new Date(),
  }

  if (data.revenue !== undefined) {
    updateData.revenue = data.revenue.toString()
  }

  if (data.startDate) {
    updateData.startDate = typeof data.startDate === 'string' ? new Date(data.startDate) : data.startDate
  }

  if (data.finishDate) {
    updateData.finishDate = typeof data.finishDate === 'string' ? new Date(data.finishDate) : data.finishDate
  }

  const result = await db
    .update(jobs)
    .set(updateData)
    .where(eq(jobs.id, id))
    .returning()

  revalidatePath('/')
  return result[0]
}

export async function deleteJob(id: number) {
  await db.delete(jobs).where(eq(jobs.id, id))
  revalidatePath('/')
}

export async function updateJobStatus(
  id: number, 
  newStatus: string, 
  maintenanceDate?: Date
) {
  const updateData: any = {
    status: newStatus,
    updatedAt: new Date(),
  }

  // Set maintenance date when marking as completed (use UTC)
  if (newStatus === 'Completed') {
    if (maintenanceDate) {
      updateData.maintenanceDate = maintenanceDate
    } else {
      // Set to today's date at midnight UTC
      const today = new Date()
      updateData.maintenanceDate = new Date(Date.UTC(
        today.getUTCFullYear(),
        today.getUTCMonth(),
        today.getUTCDate()
      ))
    }
  }

  await db
    .update(jobs)
    .set(updateData)
    .where(eq(jobs.id, id))
  revalidatePath('/')
}

export async function getJobStats() {
  const allJobs = await db.select().from(jobs)

  const totalJobs = allJobs.length
  const completedJobs = allJobs.filter((j) => j.status === 'Completed').length
  const inProgressJobs = allJobs.filter((j) => j.status === 'In Progress').length
  const totalRevenue = allJobs.reduce((sum, j) => sum + parseFloat(j.revenue.toString()), 0)
  const avgRevenue = totalJobs > 0 ? totalRevenue / totalJobs : 0

  const statusCounts = {
    'In Progress': inProgressJobs,
    'Completed': completedJobs,
    'On Hold': allJobs.filter((j) => j.status === 'On Hold').length,
  }

  const priorityCounts = {
    'Low': allJobs.filter((j) => j.priority === 'Low').length,
    'Medium': allJobs.filter((j) => j.priority === 'Medium').length,
    'High': allJobs.filter((j) => j.priority === 'High').length,
  }

  return {
    totalJobs,
    completedJobs,
    completionPercentage: totalJobs > 0 ? (completedJobs / totalJobs) * 100 : 0,
    inProgressJobs,
    totalRevenue,
    avgRevenue,
    statusCounts,
    priorityCounts,
  }
}

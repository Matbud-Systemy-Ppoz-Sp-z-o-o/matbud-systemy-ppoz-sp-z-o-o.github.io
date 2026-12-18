export type Job = {
  id: string
  title: string
  location: string
  type: "full-time" | "part-time" | "contract"
  experience: string
  description: string
  requirements: string[]
  responsibilities: string[]
  benefits: string[]
  isActive: boolean
}

const jobs: Job[] = []

/** Openings shown on the careers page. */
export async function getActiveJobs(): Promise<Job[]> {
  return jobs.filter((job) => job.isActive)
}

export async function getJobById(id: string): Promise<Job | undefined> {
  return (await getActiveJobs()).find((job) => job.id === id)
}

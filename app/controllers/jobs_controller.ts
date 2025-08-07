import Job from '#models/job'
import type { HttpContext } from '@adonisjs/core/http'
import redis from '@adonisjs/redis/services/main'
import getExternalJobs from '#services/external_jobs'
import User from '#models/user'


export default class JobsController {
  public async index({ response }: HttpContext) {
    let cachedExternalJobs = await redis.get(`externalJobs`)

    if (!cachedExternalJobs) {
      const externalJobs = await getExternalJobs()

      const jobs = externalJobs.map((job: any) => {
        return {
          ...job,
          jobDescriptions: job.jobDescriptions.jobDescription
        }
      })

      redis.setex(`externalJobs`, 60 * 60, JSON.stringify(jobs)) // 1hr cache
      cachedExternalJobs = await redis.get(`externalJobs`)
    }

    const jobs = await Job.query()
      .preload('jobDescriptions', (query) => {
        query.select('name', 'value')
      })
      .where((query) => {
        query.where('is_pending', false)
          .where('is_approved', true)
          .where('is_spam', false)
      })


    return response.json({ jobs, cachedExternalJobs: JSON.parse(cachedExternalJobs || '[]') })
  }

  public async show({ params, response }: HttpContext) {
    let job = null
    let cachedExternalJobs = await redis.get(`job:${params.id}`)

    if (cachedExternalJobs) {
      job = JSON.parse(cachedExternalJobs)
    }

    if (!cachedExternalJobs) {
      const externalJobs = await getExternalJobs()
      const externalJob = externalJobs.find((job: any) => job.id === +params.id)
      let tempJob = null

      if (externalJob) {
        tempJob = {
          ...externalJob,
          jobDescriptions: externalJob.jobDescriptions.jobDescription
        }
      } else {
        tempJob = await Job.query()
          .where('id', params.id)
          .preload('jobDescriptions', (query) => {
            query.select('name', 'value')
          })
          .first()
      }

      redis.setex(`job:${params.id}`, 60 * 60, JSON.stringify(tempJob)) // 1hr cache
      job = JSON.parse(await redis.get(`job:${params.id}`) || '{}')
    }

    return response.json({ job })
  }

  public async approve({ params, response }: HttpContext) {
    let job = await Job.query()
      .preload('jobDescriptions', (query) => {
        query.select('name', 'value')
      })
      .where('id', params.id)
      .first()

    if (!job) {
      return response.status(404).json({ message: 'Job not found' })
    }

    job.merge({ isApproved: true, isPending: false, isSpam: false })
    await job.save()

    await redis.setex(`job:${job.id}`, 60 * 60, JSON.stringify(job))

    return response.json({ message: 'Job approved' })
  }

  public async markAsSpam({ params, response }: HttpContext) {
    let job = await Job.query()
      .preload('jobDescriptions', (query) => {
        query.select('name', 'value')
      })
      .where('id', params.id)
      .first()

    if (!job) {
      return response.status(404).json({ message: 'Job not found' })
    }

    job.merge({ isApproved: false, isPending: false, isSpam: true })
    await job.save()

    await redis.setex(`job:${job.id}`, 60 * 60, JSON.stringify(job))

    return response.json({ message: 'Job marked as spam' })
  }

  public async getAllJobs({ response }: HttpContext) {
    const jobs = await Job.query()
      .preload('jobDescriptions', (query) => {
        query.select('name', 'value')
      })
      .preload('user', (query) => {
        query.select('id', 'fullName', 'email')
      })
      .orderBy('created_at', 'desc')

    return response.json({ jobs })
  }

  // FOR TESTING THE NOTIFICATIONS
  public async create({ request, response }: HttpContext) {

    const user = await User.first()

    const job = await Job.create({
      userId: user?.id,
      isPending: true,
      isApproved: false,
      isSpam: false,
      name: 'Test Job',
      department: 'Engineering',
      employmentType: 'Full-time',
      occupation: 'Software Engineer',
      occupationCategory: 'Technology',
      office: 'San Francisco',
      recruitingCategory: 'Director',
      schedule: 'Remote',
      seniority: 'Junior',
      subcompany: 'test',
      yearsOfExperience: '0-1 years'
    })

    job.related('jobDescriptions').create({
      name: 'Test Job Description',
      value: '<h1>Test Job Description</h1>'
    })

    return response.json({ job })
  }
}
import { BaseSeeder } from '@adonisjs/lucid/seeders'
import { JobFactory } from '../factories/job_factory.js'
import { JobDescriptionFactory } from '../factories/job_description_factory.js'

export default class extends BaseSeeder {
  async run() {
    const jobs = await JobFactory.createMany(1)

    // Add descriptions to jobs
    for (const job of jobs) {
      const descriptionCount = Math.floor(Math.random() * 3) + 2 // 2-4 descriptions
      for (let i = 0; i < descriptionCount; i++) {
        await JobDescriptionFactory.merge({ jobId: job.id }).create()
      }
    }
  }
}
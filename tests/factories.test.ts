import { test } from '@japa/runner'
import { JobFactory } from '../database/factories/job_factory.js'
import { JobDescriptionFactory } from '../database/factories/job_description_factory.js'

test.group('Factories', () => {
  test('should create job with job descriptions', async ({ assert }) => {
    // Create a job
    const job = await JobFactory.create()
    
    // Create job descriptions for the job
    const jobDescriptions = await JobDescriptionFactory.merge({ jobId: job.id }).createMany(3)
    
    // Assertions
    assert.exists(job.id)
    assert.exists(job.name)
    assert.exists(job.department)
    
    assert.lengthOf(jobDescriptions, 3)
    
    for (const description of jobDescriptions) {
      assert.exists(description.id)
      assert.exists(description.name)
      assert.exists(description.value)
      assert.equal(description.jobId, job.id)
      assert.include(['Job Overview', 'Responsibilities', 'Requirements', 'Qualifications', 'Benefits', 'About the Role', 'What You\'ll Do', 'What We\'re Looking For', 'Why Join Us', 'Company Culture'], description.name)
      assert.isTrue(description.value.includes('<h2>') || description.value.includes('<p>') || description.value.includes('<ul>'))
    }
  })

  test('should create job description with WYSIWYG content', async ({ assert }) => {
    const job = await JobFactory.create()
    const jobDescription = await JobDescriptionFactory.merge({ jobId: job.id }).create()
    
    // Check that the value contains HTML content
    assert.isTrue(jobDescription.value.includes('<h2>') || jobDescription.value.includes('<p>') || jobDescription.value.includes('<ul>'))
    assert.isTrue(jobDescription.value.includes('<li>') || jobDescription.value.includes('<strong>') || jobDescription.value.includes('<em>'))
  })
}) 
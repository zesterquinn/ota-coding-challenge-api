import factory from '@adonisjs/lucid/factories'
import Job from '#models/job'
import { UserFactory } from './user_factory.js'

export const JobFactory = factory
  .define(Job, async ({ faker }) => {
    return {
      userId: (await UserFactory.create()).id,
      isPending: faker.datatype.boolean(),
      isApproved: faker.datatype.boolean(),
      isSpam: faker.datatype.boolean(),
      name: faker.person.jobTitle(),
      department: faker.helpers.arrayElement([
        'Engineering',
        'Marketing',
        'Sales',
        'Human Resources',
        'Finance',
        'Operations',
        'Product',
        'Design',
        'Customer Support',
        'Legal'
      ]),
      employmentType: faker.helpers.arrayElement([
        'Full-time',
        'Part-time',
        'Contract',
        'Internship',
        'Freelance'
      ]),
      occupation: faker.person.jobTitle(),
      occupationCategory: faker.helpers.arrayElement([
        'Technology',
        'Business',
        'Creative',
        'Healthcare',
        'Education',
        'Manufacturing',
        'Retail',
        'Consulting'
      ]),
      office: faker.helpers.arrayElement([
        'New York',
        'San Francisco',
        'London',
        'Berlin',
        'Tokyo',
        'Sydney',
        'Toronto',
        'Amsterdam'
      ]),
      recruitingCategory: faker.helpers.arrayElement([
        'Entry Level',
        'Mid Level',
        'Senior',
        'Lead',
        'Manager',
        'Director',
        'Executive'
      ]),
      schedule: faker.helpers.arrayElement([
        'Monday-Friday',
        'Flexible',
        'Remote',
        'Shift Work',
        'Weekends'
      ]),
      seniority: faker.helpers.arrayElement([
        'Junior',
        'Mid-level',
        'Senior',
        'Lead',
        'Principal'
      ]),
      subcompany: faker.company.name(),
      yearsOfExperience: faker.helpers.arrayElement([
        '0-1 years',
        '1-3 years',
        '3-5 years',
        '5-8 years',
        '8+ years'
      ])
    }
  })
  .build()
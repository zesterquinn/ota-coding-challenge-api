import factory from '@adonisjs/lucid/factories'
import JobDescription from '#models/job_description'

export const JobDescriptionFactory = factory
  .define(JobDescription, async ({ faker }) => {
    return {
      jobId: '', // This will be set when creating the factory instance
      name: faker.helpers.arrayElement([
        'Job Overview',
        'Responsibilities',
        'Requirements',
        'Qualifications',
        'Benefits',
        'About the Role',
        'What You\'ll Do',
        'What We\'re Looking For',
        'Why Join Us',
        'Company Culture'
      ]),
      value: faker.helpers.arrayElement([
        `<h2>Job Overview</h2>
        <p>We are seeking a talented and motivated individual to join our dynamic team. This role offers an exciting opportunity to work on cutting-edge projects and make a real impact in our organization.</p>
        <ul>
          <li>Collaborate with cross-functional teams</li>
          <li>Drive innovation and continuous improvement</li>
          <li>Contribute to strategic initiatives</li>
        </ul>`,

        `<h2>Responsibilities</h2>
        <p>As a key member of our team, you will be responsible for:</p>
        <ul>
          <li><strong>Project Management:</strong> Lead and coordinate multiple projects simultaneously</li>
          <li><strong>Team Collaboration:</strong> Work closely with stakeholders across departments</li>
          <li><strong>Problem Solving:</strong> Identify and resolve complex challenges efficiently</li>
          <li><strong>Innovation:</strong> Contribute fresh ideas and approaches to improve processes</li>
        </ul>`,

        `<h2>Requirements</h2>
        <p>To be successful in this role, you should have:</p>
        <ul>
          <li>Bachelor's degree in a relevant field or equivalent experience</li>
          <li>Strong analytical and problem-solving skills</li>
          <li>Excellent communication and interpersonal abilities</li>
          <li>Proven track record of delivering results</li>
        </ul>
        <p><em>We value diversity and encourage applications from all backgrounds.</em></p>`,

        `<h2>Qualifications</h2>
        <p>Our ideal candidate possesses:</p>
        <ul>
          <li><strong>Experience:</strong> 3+ years in a similar role</li>
          <li><strong>Technical Skills:</strong> Proficiency in relevant tools and technologies</li>
          <li><strong>Leadership:</strong> Demonstrated ability to lead and mentor others</li>
          <li><strong>Adaptability:</strong> Comfortable working in a fast-paced environment</li>
        </ul>`,

        `<h2>Benefits</h2>
        <p>We offer a comprehensive benefits package including:</p>
        <ul>
          <li>Competitive salary and equity options</li>
          <li>Health, dental, and vision insurance</li>
          <li>Flexible work arrangements and remote options</li>
          <li>Professional development opportunities</li>
          <li>Generous paid time off and holidays</li>
        </ul>
        <p>Join us and be part of something extraordinary!</p>`
      ])
    }
  })
  .build() 
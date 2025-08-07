import env from '#start/env'
import { XMLParser } from 'fast-xml-parser'

export default async function getExternalJobs() {
  const parser = new XMLParser()
  const externalJobsResponse = await fetch(`${env.get('EXTERNAL_JOBS_API_URL')}/xml`)
  const externalJobsResponseText = await externalJobsResponse.text()

  return parser.parse(externalJobsResponseText)['workzag-jobs'].position
}
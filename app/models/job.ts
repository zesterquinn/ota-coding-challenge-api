import { DateTime } from 'luxon'
import { BaseModel, column, beforeCreate, belongsTo, hasMany, afterCreate } from '@adonisjs/lucid/orm'
import { randomUUID } from 'node:crypto'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import User from '#models/user'
import JobDescription from '#models/job_description'
import mail from '@adonisjs/mail/services/main'
import env from '#start/env'

export default class Job extends BaseModel {
  static selfAssignPrimaryKey = true

  @beforeCreate()
  static assignUuid(job: Job) {
    job.id = randomUUID()
  }

  @afterCreate()
  static async notifyModerators(job: Job) {
    const user = await User.query().where('id', job.userId).withCount('jobs').first()

    if (user?.$extras.jobs_count <= 1) {
      await mail.sendLater((message) => {
        message
          .to('zesterquinn.albano@gmail.com')
          .subject(`${user?.email} has posted a new job`)
          .html(`
            <h3>${user?.fullName} has posted a new job for the first time</h3>
            <p>Click the link below to view the job:</p>
            <a href="${env.get('FRONT_END_URL')}/manage-jobs/${job.id}">View Job</a>
            `)
      })
    }
  }

  @column({ isPrimary: true })
  declare id: string

  @column()
  declare userId: string

  @column()
  declare isPending: boolean

  @column()
  declare isApproved: boolean

  @column()
  declare isSpam: boolean

  @column()
  declare name: string

  @column()
  declare department: string

  @column()
  declare employmentType: string

  @column()
  declare occupation: string

  @column()
  declare occupationCategory: string

  @column()
  declare office: string

  @column()
  declare recruitingCategory: string

  @column()
  declare schedule: string

  @column()
  declare seniority: string

  @column()
  declare subcompany: string

  @column()
  declare yearsOfExperience: string

  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>

  @hasMany(() => JobDescription)
  declare jobDescriptions: HasMany<typeof JobDescription>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
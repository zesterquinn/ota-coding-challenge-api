import { DateTime } from 'luxon'
import { randomUUID } from 'node:crypto'
import { BaseModel, column, beforeCreate, belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Job from '#models/job'

export default class JobDescription extends BaseModel {
  static selfAssignPrimaryKey = true

  @beforeCreate()
  static assignUuid(jobDescription: JobDescription) {
    jobDescription.id = randomUUID()
  }

  @column({ isPrimary: true })
  declare id: string

  @column()
  declare jobId: string

  @column()
  declare name: string

  @column()
  declare value: string

  @belongsTo(() => Job)
  declare job: BelongsTo<typeof Job>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
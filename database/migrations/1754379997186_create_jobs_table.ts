import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'jobs'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.uuid('id').primary().notNullable()
      table.uuid('user_id').references('users.id').onDelete('CASCADE')

      table.boolean('is_pending').notNullable().defaultTo(true)
      table.boolean('is_approved').notNullable().defaultTo(false)
      table.boolean('is_spam').notNullable().defaultTo(false)

      table.string('name').notNullable()
      table.string('department').notNullable()
      table.string('employment_type').notNullable()
      table.string('occupation').nullable()
      table.string('occupation_category').nullable()
      table.string('office').nullable()
      table.string('recruiting_category').notNullable()
      table.string('schedule').notNullable()
      table.string('seniority').notNullable()
      table.string('subcompany').notNullable()
      table.string('years_of_experience').notNullable()

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
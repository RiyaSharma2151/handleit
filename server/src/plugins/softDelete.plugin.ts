import type { HydratedDocument, Model, Query, Schema } from 'mongoose'

const FIND_QUERY_MIDDLEWARE = ['find', 'findOne', 'findOneAndUpdate', 'countDocuments'] as const

export interface SoftDeleteMethods {
  deletedAt: Date | null
  softDelete(): Promise<HydratedDocument<this>>
  restore(): Promise<HydratedDocument<this>>
}

export interface SoftDeleteModel<T> extends Model<T & SoftDeleteMethods> {
  findDeleted(filter?: Record<string, unknown>): ReturnType<Model<T>['find']>
}

export function softDeletePlugin(schema: Schema) {
  schema.add({ deletedAt: { type: Date, default: null } })

  for (const op of FIND_QUERY_MIDDLEWARE) {
    schema.pre(op, function (this: Query<unknown, unknown>) {
      if (!this.getOptions().includeDeleted) {
        this.where({ deletedAt: null })
      }
    })
  }

  schema.methods.softDelete = function () {
    this.deletedAt = new Date()
    return this.save()
  }

  schema.methods.restore = function () {
    this.deletedAt = null
    return this.save()
  }

  schema.statics.findDeleted = function (filter: Record<string, unknown> = {}) {
    return this.find({ ...filter, deletedAt: { $ne: null } }).setOptions({ includeDeleted: true })
  }
}

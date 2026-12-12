import {
  HydratedDocument,
  Model,
  QueryFilter,
  QueryOptions,
  Types,
  UpdateQuery,
} from "mongoose";

export abstract class AbstractRepository<T> {
  constructor(protected readonly model: Model<T>) {}
  async create(data: T): Promise<HydratedDocument<T>> {
    return this.model.create(data);
  }
  async update(
    filter: QueryFilter<T>,
    newData: UpdateQuery<T>,
    options: QueryOptions<T>,
  ): Promise<HydratedDocument<T> | null> {
    return this.model.findOneAndUpdate(filter, newData, options);
  }
  async delete(id: Types.ObjectId) {
    return this.model.findByIdAndDelete(id);
  }
  async deleteMany(filter: QueryFilter<T>) {
    return this.model.deleteMany(filter);
  }
  async getOne(
    filter: QueryFilter<T>,
    options?: QueryOptions<T>,
  ): Promise<HydratedDocument<T> | null> {
    return this.model.findOne(filter, {}, options);
  }
  async getAll(filter: QueryFilter<T>, options?: QueryOptions<T>) {
    return this.model.find(filter, {}, options);
  }
}

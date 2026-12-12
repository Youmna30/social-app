"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AbstractRepository = void 0;
class AbstractRepository {
    model;
    constructor(model) {
        this.model = model;
    }
    async create(data) {
        return this.model.create(data);
    }
    async update(filter, newData, options) {
        return this.model.findOneAndUpdate(filter, newData, options);
    }
    async delete(id) {
        return this.model.findByIdAndDelete(id);
    }
    async deleteMany(filter) {
        return this.model.deleteMany(filter);
    }
    async getOne(filter, options) {
        return this.model.findOne(filter, {}, options);
    }
    async getAll(filter, options) {
        return this.model.find(filter, {}, options);
    }
}
exports.AbstractRepository = AbstractRepository;

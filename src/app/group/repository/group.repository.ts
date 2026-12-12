import { injectable } from "tsyringe";
import { AbstractRepository } from "../../../lib/db/abstract.repository";
import { IGroup } from "../interface/group.interface";
import { Group } from "../model/group.model";

@injectable()
export class GroupRepository extends AbstractRepository<IGroup> {
  constructor() {
    super(Group);
  }
}

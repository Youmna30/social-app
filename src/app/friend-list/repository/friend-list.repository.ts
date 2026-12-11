import { Model } from "mongoose";
import { AbstractRepository } from "../../../lib/db/abstract.repository";
import { injectable } from "tsyringe";
import { IFriendList } from "../Interface/friend-list.interface";
import { FriendList } from "../model/friend-list.model";

@injectable()
export class FriendListRepository extends AbstractRepository<IFriendList> {
  constructor() {
    super(FriendList as unknown as Model<IFriendList>);
  }
}

import { model, Schema } from "mongoose";
import { IGroup } from "../interface/group.interface";

const groupSchema = new Schema<IGroup>(
  {
    roomId: { type: String, required: true },
    name: { type: String, required: true },
    users: [{ type: Schema.Types.ObjectId, ref: "User", required: true }],
    admins: [{ type: Schema.Types.ObjectId, ref: "User", required: true }],
  },
  {
    timestamps: true,
  },
);

export const Group = model<IGroup>("Group", groupSchema);

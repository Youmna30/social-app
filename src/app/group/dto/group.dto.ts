import { Types } from "mongoose";
import { z } from "zod";
export const createGroupDto = z.object({
  name: z.string().trim().min(1).max(100),
  roomId: z.string().trim().min(1).max(100).optional(),
  users: z.array(
    z
      .string()
      .refine((id) => Types.ObjectId.isValid(id), {
        error: "Invalid user ID",
      })
      .transform((id) => new Types.ObjectId(id)),
  ),
  admins: z
    .array(
      z
        .string()
        .refine((id) => Types.ObjectId.isValid(id), {
          error: "Invalid admin ID",
        })
        .transform((id) => new Types.ObjectId(id)),
    )
    .optional(),
});

import container from "../../../lib/di/container";
import { TOKENS } from "../../../lib/di/tokens";
import { UserService } from "../service/user.service";

const userService = container.resolve<UserService>(TOKENS.UserService);
export const GQLUserResolver = async function (
  parents: any,
  args: { id: string },
) {
  const user = await userService.getProfile(args.id);
  return user;
};

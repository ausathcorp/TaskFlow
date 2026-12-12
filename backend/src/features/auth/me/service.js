import { getUserById } from '../shared/services/user.js'

export async function getUserProfile(userId) {
  const user = await getUserById(userId, { __v: 0 }, { lean: true });
  return user;
}
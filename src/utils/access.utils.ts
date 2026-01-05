import { db } from './db.connection';
import { access } from '../schema/access';

export async function createAccess(permission: string) {
  const [acc] = await db.insert(access).values({ permission }).returning();
  return acc;
}

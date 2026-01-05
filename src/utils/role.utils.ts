import { db } from './db.connection';
import { roles } from '../schema/role';
import { roleAccess } from '../schema/roleAccess';
import { eq, and } from 'drizzle-orm';

export async function createRole(name: string, description: string = '') {
  const [role] = await db
    .insert(roles)
    .values({ name, description })
    .returning();
  return role;
}

export async function assignAccessToRole(roleId: string, accessId: string) {
  await db.insert(roleAccess).values({ roleId, accessId });
}

export async function removeAccessFromRole(roleId: string, accessId: string) {
  await db
    .delete(roleAccess)
    .where(
      and(eq(roleAccess.roleId, roleId), eq(roleAccess.accessId, accessId))
    );
}

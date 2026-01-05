import { db } from './db.connection';
import { users } from '../schema/user';
import { userRoles } from '../schema/userRole';
import { access } from '../schema/access';
import { roleAccess } from '../schema/roleAccess';
import { roles } from '../schema/role';

import { eq, and } from 'drizzle-orm';

export async function createUser(name: string, email: string) {
  const [user] = await db.insert(users).values({ name, email }).returning();
  return user;
}

export async function assignRoleToUser(userId: string, roleId: string) {
  await db.insert(userRoles).values({ userId, roleId });
}

export async function removeRoleFromUser(userId: string, roleId: string) {
  await db
    .delete(userRoles)
    .where(and(eq(userRoles.userId, userId), eq(userRoles.roleId, roleId)));
}

export async function getUserPermissions(userId: string) {
  return db
    .select({ permission: access.permission })
    .from(users)
    .innerJoin(userRoles, eq(users.id, userRoles.userId))
    .innerJoin(roles, eq(userRoles.roleId, roles.id))
    .innerJoin(roleAccess, eq(roles.id, roleAccess.roleId))
    .innerJoin(access, eq(roleAccess.accessId, access.id))
    .where(eq(users.id, userId));
}

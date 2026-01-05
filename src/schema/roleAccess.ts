import { pgTable, uuid, primaryKey } from 'drizzle-orm/pg-core';
import { roles } from './role';
import { access } from './access';

export const roleAccess = pgTable(
  'role_access',
  {
    roleId: uuid('role_id')
      .references(() => roles.id, { onDelete: 'cascade' })
      .notNull(),

    accessId: uuid('access_id')
      .references(() => access.id, { onDelete: 'cascade' })
      .notNull(),
  },
  (t) => ({
    pk: primaryKey({ columns: [t.roleId, t.accessId] }),
  })
);

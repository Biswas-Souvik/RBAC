import { pgTable, uuid, varchar } from 'drizzle-orm/pg-core';

export const access = pgTable('access', {
  id: uuid('id').defaultRandom().primaryKey(),
  permission: varchar('permission', { length: 150 }).notNull().unique(),
});

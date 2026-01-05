import 'dotenv/config';

import {
  createUser,
  assignRoleToUser,
  removeRoleFromUser,
  getUserPermissions,
} from './utils/user.utils';

import {
  createRole,
  assignAccessToRole,
  removeAccessFromRole,
} from './utils/role.utils';

import { createAccess } from './utils/access.utils';

async function main() {
  const user = await createUser('Souvik', 'souvik.demo@example.com');
  console.log('User created: ', user, '\n');

  const internRole = await createRole('intern');
  console.log('Role created:', internRole, '\n');

  const s3Get = await createAccess('s3:GetObject');
  console.log('✅ Access created:', s3Get, '\n');

  await assignAccessToRole(internRole.id, s3Get.id);

  await assignRoleToUser(user.id, internRole.id);

  let permissions = await getUserPermissions(user.id);
  console.log(
    'Permissions: ',
    permissions.map((p) => p.permission),
    '\n'
  );

  await removeRoleFromUser(user.id, internRole.id);

  permissions = await getUserPermissions(user.id);
  console.log(
    '✅ Effective permissions:',
    permissions.map((p) => p.permission),
    '\n'
  );
}

main();

import 'dotenv/config';
import { createUser } from './user.utils';
import { createRole } from './role.utils';
import { createAccess } from './access.utils';
import { assignRoleToUser } from './user.utils';
import { assignAccessToRole } from './role.utils';

async function seed() {
  const user = await createUser('Souvik', 'souvik@example.com');

  const adminRole = await createRole('admin', 'Full access');
  const devRole = await createRole('developer', 'Lambda + S3 access');

  const lambdaInvoke = await createAccess('lambda:InvokeFunction');
  const s3Put = await createAccess('s3:PutObject');

  await assignAccessToRole(adminRole.id, lambdaInvoke.id);
  await assignAccessToRole(adminRole.id, s3Put.id);

  await assignAccessToRole(devRole.id, lambdaInvoke.id);

  await assignRoleToUser(user.id, adminRole.id);

  console.log('✅ Seed completed');
  process.exit(0);
}

seed().catch(console.error);

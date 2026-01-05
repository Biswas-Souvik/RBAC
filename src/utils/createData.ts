import 'dotenv/config';
import { createUser } from './user.utils';
import { createRole } from './role.utils';
import { createAccess } from './access.utils';
import { assignRoleToUser } from './user.utils';
import { assignAccessToRole } from './role.utils';

async function create() {
  const users = [
    ['Souvik', 'souvik@example.com'],
    ['Naveen P', 'naveenp@example.com'],
    ['Naveen G', 'naveeng@example.com'],
  ];
  const newUsers = [];
  for (const [name, email] of users) {
    const newUser = await createUser(name, email);
    newUsers.push(newUser);
    console.log('Created User: ', newUser);
  }

  const roles = ['admin', 'dev', 'finance'];
  const newRoles = [];

  for (const role of roles) {
    const newRole = await createRole(role);
    newRoles.push(newRole);
    console.log('Created Role: ', newRole);
  }

  const accesses = ['lambda:InvokeFunction', 's3:PutObject'];
  const newAccesses = [];
  for (const access of accesses) {
    const newAccess = await createAccess(access);
    newAccesses.push(newAccess);
    console.log('Created Access: ', newAccess);
  }

  const adminRole = newRoles[0];
  const devRole = newRoles[1];

  const lambdaInvoke = newAccesses[0];
  const s3Put = newAccesses[1];

  const souvikUser = newUsers[0];

  await assignAccessToRole(adminRole.id, lambdaInvoke.id);
  await assignAccessToRole(adminRole.id, s3Put.id);

  await assignAccessToRole(devRole.id, lambdaInvoke.id);

  await assignRoleToUser(souvikUser.id, adminRole.id);

  console.log('Data Created.');
}

create();

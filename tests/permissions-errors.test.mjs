import test from 'node:test'; import assert from 'node:assert/strict'; import { fileURLToPath } from 'node:url'; import { loadTypeScript } from './helpers/load-typescript.mjs';
const root=fileURLToPath(new URL('..',import.meta.url));
const m=await loadTypeScript('backend/src/shared/utils/permissions.ts',{root,stubs:{'@prisma/client':{Role:{OWNER:'OWNER',ADMIN:'ADMIN',AGENT:'AGENT',REQUESTER:'REQUESTER'}}}});
test('owner wildcard grants a known permission',()=>assert.equal(m.hasPermission('OWNER','ticket:delete'),true));
test('requester is refused an admin mutation',()=>assert.equal(m.hasPermission('REQUESTER','user:manage'),false));
test('unknown role fails closed',()=>assert.equal(m.hasPermission('UNKNOWN','ticket:read'),false));

test('requester own-read is distinct from broad read and agent cannot delete',()=>{
 assert.equal(m.hasPermission('REQUESTER','ticket:read:own'),true);assert.equal(m.hasPermission('REQUESTER','ticket:read'),false);assert.equal(m.hasPermission('AGENT','ticket:update'),true);assert.equal(m.hasPermission('AGENT','ticket:delete'),false);
});
test('permission strings are exact, while owner wildcard also allows unknown names',()=>{
 assert.equal(m.hasPermission('ADMIN','Ticket:read'),false);assert.equal(m.hasPermission('ADMIN','typo'),false);assert.equal(m.hasPermission('OWNER','typo'),true);
});

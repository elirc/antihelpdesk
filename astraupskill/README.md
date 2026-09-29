# Helpdesk permission policy workshop

Read the actual [hasPermission helper](../backend/src/shared/utils/permissions.ts) and run [the permission lab](../tests/permissions-errors.test.mjs). This is a focused authorization lesson for CRUD operations: creation, broad reading, own-record reading, updating, deletion and administrative actions have different permission strings. Production policy is unchanged.

Start with a role-action table, predict each boolean, then examine two tricky cases: REQUESTER has ticket:read:own but not ticket:read, while OWNER's wildcard accepts even an unknown permission name. The exercises connect policy lookup to the separate responsibility of filtering rows. A boolean permission helper cannot prove that a requester sees only their own tickets; that guarantee must be checked where records are queried.

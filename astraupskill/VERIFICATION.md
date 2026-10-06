# What the five cases establish

The runtime cases cover owner wildcard success, requester administrative refusal, unknown-role denial, own-read versus broad-read and agent update versus delete, plus exact spelling and owner handling of unknown permission names. The [snapshot](snapshots/permissions.ts.original.txt) preserves the original policy; no production rule was changed.

Only Prisma enum values are adapted. The permission lookup itself executes from the existing TypeScript file. There is no database, session, HTTP route or resource ownership check in this run. The workshop deliberately teaches those limits so a role matrix is not mistaken for complete access control. Follow the practice query exercise with a real route/repository regression before claiming cross-user data isolation.

## Astra execution evidence

The captured focused production-source suite executed 5 tests: all passed, zero failed and zero skipped. The [exact command and limits](evidence/results.json) are preserved; the TAP log itself was not committed, so reproduce it directly — `node --experimental-vm-modules --test tests/permissions-errors.test.mjs` from the repo root prints `# pass 5`.

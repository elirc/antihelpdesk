# Debug the smallest policy boundary

Run node --experimental-vm-modules --test tests/permissions-errors.test.mjs. The test loads backend/src/shared/utils/permissions.ts and supplies only the Prisma enum import. Assertions examine boolean results from the real hasPermission implementation; there is no fake allow-all guard.

When a result surprises you, inspect the role array, wildcard branch and exact permission spelling in that order. For an unknown role, the fallback array should deny access. For OWNER, unknown names still return true because wildcard comes first. A passing helper test says nothing about session authenticity or whether a route invokes this helper. Those are distinct integration boundaries and should be named explicitly in a code review.

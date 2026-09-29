# Capability differs from row scope

The helper answers whether a role has a named capability. It receives neither a ticket nor a user id, so it cannot decide which ticket belongs to a requester. ticket:read:own is a vocabulary entry whose enforcement depends on downstream code that adds a requester predicate.

Exact string matching also matters. Ticket:read differs from ticket:read, and an unknown name is denied for ADMIN. OWNER bypasses that distinction because wildcard is checked first. That is existing behavior, not validation of permission names. During review, separate role authorization, permission spelling and record filtering. Testing one dimension does not prove the others, even when all appear in the same route.

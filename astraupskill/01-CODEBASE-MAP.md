# Map roles to exact strings

PERMISSIONS defines OWNER, ADMIN, AGENT and REQUESTER arrays. hasPermission reads the selected array or falls back to an empty array for an unknown role. It first checks for the wildcard string, then checks exact membership of the requested permission.

OWNER has wildcard access. ADMIN includes ticket deletion and user management. AGENT can update and assign tickets but lacks ticket deletion. REQUESTER can create tickets, read own tickets and create comments. The module imports Prisma's Role type; the lab supplies enum values while executing the actual function. No repository, session or route runs. Follow callers separately before interpreting ticket:read:own as an enforced database ownership condition.

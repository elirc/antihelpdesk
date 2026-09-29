# Answers and review prompts

OWNER permits every listed action through wildcard. ADMIN permits deletion and user management but has neither comment:create nor ticket:read:own in its array. AGENT permits comment creation but not deletion, user management or own-read. REQUESTER permits comment creation and own-read, but not deletion or user management.

Unknown roles use an empty array and deny. OWNER with an unknown permission still permits because wildcard is evaluated first. A requester query must derive the requester id from authenticated context and include it in the database predicate; user-supplied ownership fields are insufficient. Review whether callers use the intended broad or own-read permission, and whether missing actions reflect deliberate product policy before changing this matrix.

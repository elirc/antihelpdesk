# Practice without the answer table

Predict OWNER, ADMIN, AGENT and REQUESTER results for ticket:delete, user:manage, comment:create and ticket:read:own. Do not infer missing entries from a role's name. Write the table before running additional assertions.

Next compare an unknown role with an unknown permission supplied to OWNER. Explain which branch determines each result. Finally sketch a ticket query for a requester that uses the authenticated user id to restrict rows. Identify what must happen before that query and what a cross-user regression fixture should contain. Keep the query sketch separate from this helper lab: it is a proposed integration exercise, not code already verified by the five executed cases.

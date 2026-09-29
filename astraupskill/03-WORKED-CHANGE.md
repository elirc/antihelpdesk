# Work through requester and agent decisions

Call hasPermission('REQUESTER','ticket:read:own'): the array contains that exact value, so the result is true. Change only the permission to ticket:read and the result becomes false. Now use AGENT with ticket:update and ticket:delete; the results are true and false respectively.

The runtime test asserts these paired decisions directly against the existing source. This paired fixture prevents a misleading broad statement such as requesters can read tickets from hiding the distinction between own and all records. The teaching addition also checks unknown roles and permission spelling. It adds no new role or runtime authorization rule. Use the preserved source snapshot when comparing any future permission expansion.

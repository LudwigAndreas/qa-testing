---
description: Write the test plan and draft cases for a ticket
argument-hint: <JIRA-KEY>
---
Ticket: $ARGUMENTS. Change name: the key in lowercase.

1. If openspec/changes/<name> is missing: `openspec new change <name> --schema qa-testing`
2. For test-plan, then test-cases: run
   `openspec instructions <artifact> --change <name>` and follow it.
3. Stop. Ask QA to review and set `QA review: APPROVED` in test-cases.md.
4. Only after approval, create tasks.md the same way.

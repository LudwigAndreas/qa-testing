---
description: Create Zephyr cases and autotests from approved cases
argument-hint: <JIRA-KEY>
---
Change: $ARGUMENTS in lowercase.

1. Stop unless test-cases.md says `QA review: APPROVED` and no open question is a blocker.
2. Run `openspec instructions apply --change <name>` and work through tasks.md.
3. Use branch qa/<KEY>. Read CLAUDE.md before writing tests.
4. Show the Zephyr changes and get confirmation before writing them.

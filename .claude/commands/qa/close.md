---
description: Propose DONE, bug or question for a ticket
argument-hint: <JIRA-KEY>
---
Based on the verify results for $ARGUMENTS:
- All planned cases ran and passed: propose moving to DONE.
- Product bug: draft a linked bug (steps, expected, actual, evidence).
- Unclear requirement: draft a question to the developer or analyst.
- Anything skipped or not run: the ticket stays open.

Show the draft and wait for QA's explicit confirmation before changing Jira.
After DONE, archive with `openspec archive <name>`.

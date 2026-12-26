---
description: Run the ticket's tests against the QA environment
argument-hint: <JIRA-KEY>
---
1. Confirm which environment and build you are testing.
2. Run the tests for $ARGUMENTS (`npx playwright test --grep <zephyr keys>`).
3. List manual cases and ask QA for their results.
4. Show a summary: passed, failed, skipped, not run. Skipped is not passed.
5. After confirmation, run `npm run zephyr:upload`.
6. For each failure say whether it looks like a product bug, test bug,
   environment problem or unclear requirement, with evidence.

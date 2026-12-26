# QA repo

- System context: ../analytic-context-repo (read-only, never commit there).
- Expected behavior comes from tickets and specs, never from code.
- Tests: tests/api/<capability>/ and tests/ui/<capability>/, page objects in pages/.
- Title format: `PROJ-T123 viewer cannot open admin report`.
- Selectors: role or label first, then data-testid. No fixed sleeps.
- Each test creates or owns its data and can run in parallel.
- Known product bug: `test.fail()` with the bug key.
- Never weaken an assertion to get a pass. No secrets in Git.
- Don't run scripts from legacy/ without reading what they change.

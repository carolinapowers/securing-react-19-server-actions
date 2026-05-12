---
description: Run validation tests for a specific step (usage: /run-test 2)
---

Call the `run_tests` MCP tool with stepNumber: {{arg1}}.

If additional arguments are provided ({{arg2}}, {{arg3}}, etc.), pass them as test tags.

The tool executes the test file for the given step and reports pass/fail results for each task.

Recommended after: /enhance-tests (to verify tests fail before solution) or /apply-solution (to verify tests pass)

Example:
- /run-test 2 - Run all tests for step 2
- /run-test 2 @2.1 @2.2 - Run only tests tagged @2.1 and @2.2

---
Authors: customize this command to fit your project's needs.

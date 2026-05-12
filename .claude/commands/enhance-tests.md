---
description: Enhance test stubs with real AST-based validations (usage: /enhance-tests 3)
---

Call the `enhance_tests` MCP tool with stepNumber: {{arg1}}.

The tool reads the test file, STEP file, and test runner docs, then returns a detailed enhancement prompt. Follow the returned prompt to replace stub assertions with real AST-based validations.

Recommended after: /enhance-step

Example:
- /enhance-tests 3 - Enhance tests for step 3

---
Authors: customize this command to fit your project's needs.

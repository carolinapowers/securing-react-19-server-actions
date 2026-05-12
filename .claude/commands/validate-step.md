---
description: Validate a STEP file against Pluralsight Code Lab Standards (usage: /validate-step 3)
---

Call the `validate_step` MCP tool with stepNumber: {{arg1}}.

The tool checks STEP{{arg1}}.md for compliance with CODE_LABS_STANDARDS.md and reports formatting, voice, and structure issues with suggestions for fixes. Review the feedback and fix any issues found.

Recommended after: /run-test (once all tests pass with solution applied)

Example:
- /validate-step 3 - Validate STEP3.md

---
Authors: customize this command to fit your project's needs.

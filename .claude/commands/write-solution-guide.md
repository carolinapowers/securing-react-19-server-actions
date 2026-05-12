---
description: Write complete solution guide with working code (usage: /write-solution-guide 3)
---

Call the `write_solution_guide` MCP tool with stepNumber: {{arg1}}.

The tool reads the SOLUTION template, STEP file, test file, and LAB_OPPORTUNITY.md, then returns a detailed enhancement prompt. Follow the returned prompt to write complete, copy-paste ready solution code in SOLUTION{{arg1}}.md.

Recommended after: /enhance-tests

Example:
- /write-solution-guide 3 - Write solution guide for step 3

---
Authors: customize this command to fit your project's needs.

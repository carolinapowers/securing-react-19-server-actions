---
description: Apply the solution for a specific step (usage: /apply-solution 2)
---

Call the `apply_solution` MCP tool with stepNumber: {{arg1}}.

The tool reads SOLUTION{{arg1}}.md and returns the code changes to implement, along with the git branch state. Apply all the code changes from the returned instructions.

Recommended after: /write-solution-guide

Example:
- /apply-solution 2 - Apply solution for step 2

---
Authors: customize this command to fit your project's needs.

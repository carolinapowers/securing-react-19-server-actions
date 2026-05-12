---
description: Create a new step with content, tests, and solution template (usage: /create-step 3)
---

Call the `create_step` MCP tool with stepNumber: {{arg1}}.

If LAB_OPPORTUNITY.md exists, title and tasks will be auto-filled from it. Otherwise, ask the user for:
- Step title (e.g., "Implementing Server Actions")
- List of tasks (e.g., "Create Server Action", "Add form validation", "Implement error handling")

And pass them as title and tasks arguments.

Recommended after: /implement-app (for the first step)

Example:
- /create-step 3 - Create step 3 (auto-fills from LAB_OPPORTUNITY.md if available)

---
Authors: customize this command to fit your project's needs.

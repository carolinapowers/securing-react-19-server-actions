---
description: Enhance a step template with educational content (usage: /enhance-step 3)
---

Call the `enhance_step` MCP tool with stepNumber: {{arg1}}.

The tool reads STEP{{arg1}}.md, LAB_OPPORTUNITY.md, and Pluralsight standards, then returns a detailed enhancement prompt. Follow the returned prompt to fill all [PLACEHOLDER] markers with real educational content.

Recommended after: /create-step

Example:
- /enhance-step 3 - Enhance STEP3.md with educational content

---
Authors: customize this command to fit your project's needs.

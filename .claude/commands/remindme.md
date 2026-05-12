---
description: Show all available Code Lab commands
---

# Available Code Lab Commands

## App Setup
- `/implement-app` - Build the initial application from the Application Overview
  - Reads LAB_OPPORTUNITY.md and auto-detects framework
  - Example: `/implement-app`

## Step Management
- `/create-step <step-number>` - Create a new step with content, tests, and solution
  - Example: `/create-step 3`
  - Auto-fills from LAB_OPPORTUNITY.md if available

- `/run-test <step-number>` - Run validation tests for a specific step
  - Example: `/run-test 2`
  - With tags: `/run-test 2 @2.1 @2.2`

- `/apply-solution <step-number>` - Apply the solution for a specific step
  - Example: `/apply-solution 2`

## Content Enhancement
- `/enhance-step <step-number>` - Fill in placeholders in STEP file
  - Example: `/enhance-step 3`

- `/enhance-tests <step-number>` - Enhance test stubs with real validations
  - Example: `/enhance-tests 3`

- `/write-solution-guide <step-number>` - Write complete solution code
  - Example: `/write-solution-guide 3`

- `/validate-step <step-number>` - Check STEP file against Pluralsight standards
  - Example: `/validate-step 3`

## Development Commands

- `npm run dev` - Start the development server
- `npm test` - Run all tests
- `npm run build` - Build the project

## MCP Tools Available

You can also invoke these tools directly with natural language:

- `create_step` - Create a new step
  - "Create step 3" (auto-fills from LAB_OPPORTUNITY.md)
  - "Create step 3 about Implementing Server Actions with tasks: ..." (custom override)

- `run_tests` - Run validation tests
  - "Run tests for step 2"
  - "Run tests for step 2 with tags @2.1 and @2.2"

- `apply_solution` - Read and apply solution
  - "Apply the solution for step 2"
  - "Implement the solution for step 2"

## Recommended Workflow

1. `/create-step 2` - Create step with content, tests, and solution template
2. `/enhance-step 2` - Fill in educational content
3. `/enhance-tests 2` - Replace test stubs with real validations
4. `/run-test 2` - Verify tests fail (before solution)
5. `/write-solution-guide 2` - Write complete solution code
6. `/apply-solution 2` - Apply solution code changes
7. `/run-test 2` - Verify tests pass (after solution)
8. `/validate-step 2` - Check against Pluralsight standards

## Tips

- Use slash commands for speed: `/run-test 2`
- Use natural language for flexibility: "Run tests for step 2 with only @2.1"
- LAB_OPPORTUNITY.md enables context-aware creation
- Type `/remindme` anytime to see this list

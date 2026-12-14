
# Schemly Standard Operating Procedure

## GitHub Development Workflow

### Step 1: Create an Issue

Create a GitHub issue describing one specific development task.

Include:

- Task title
- Description
- Expected functionality
- Acceptance criteria
- Assigned developer

### Step 2: Create a Branch

Create a feature branch from development.

Examples:

- frontend/login-page
- backend/authentication
- database/project-schema
- analytics/cost-forecasting
- docs/update-readme

### Step 3: Develop the Feature

Implement the assigned functionality using VS Code.

Test the changes locally using Docker Compose.

### Step 4: Commit Changes

Use clear and descriptive commit messages.

Follow the commit conventions in commit-manual.md.

### Step 5: Push the Branch

Publish the committed changes to GitHub.

### Step 6: Create a Pull Request

Create a pull request targeting the development branch.

Describe the implemented changes and testing results.

### Step 7: Code Review

At least one group member should review the changes before merging.

### Step 8: Merge

Merge approved changes into development.

Merge development into main only when the integrated system is stable and approved by the team.

## Security Guidelines

- Never commit passwords or environment secrets.
- Never upload confidential client records.
- Review staged files before committing.
- Test changes before merging.

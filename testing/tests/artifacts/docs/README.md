# DemographAI E2E Testing Documentation

This project uses **Playwright** for End-to-End (E2E) testing.

## Directory Structure
-   `tests/e2e/`: Contains the test specification files (e.g., `analysis-flow.spec.ts`).
-   `tests/artifacts/reports/`: Contains the generated performance reports (e.g., `test_output.txt`).

## How to Run Tests

Run the following command in the project root:

```bash
npx playwright test
```

## Viewing Results

After the test completes, check the report file:
`tests/artifacts/reports/test_output.txt`

This file contains the performance metrics for the latest test run, including:
1.  **Homepage Load Time**
2.  **Analysis Workflow Duration**

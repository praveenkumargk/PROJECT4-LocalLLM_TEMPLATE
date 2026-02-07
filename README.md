# VWO Automation Test Suite

This is a comprehensive Playwright-based automation suite for VWO (Visual Website Optimizer).

## Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher)
- [npm](https://www.npmjs.com/)

## Installation
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

## Configuration
1. Copy `.env.example` to `.env`.
2. Update the credentials and environment variables in the `.env` file.
   ```bash
   cp .env.example .env
   ```

## Running Tests
- **Run all tests**:
  ```bash
  npm test
  ```
- **Run smoke tests**:
  ```bash
  npm run test:smoke
  ```
- **Run tests in a specific environment**:
  ```bash
  npm run test:staging
  # or
  npm run test:prod
  ```
- **Run tests with UI mode**:
  ```bash
  npx playwright test --ui
  ```

## Project Structure
- `src/pages/`: Page Object Models (POM).
- `src/tests/`: Test suites grouped by type (Smoke, Functional, API, etc.).
- `src/utils/`: Utility classes for API, Environment, and common helpers.
- `playwright.config.ts`: Main Playwright configuration.

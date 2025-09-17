# Wallee Magento E2E Test Suite

This project contains an automated end-to-end (E2E) test suite for the Luma Magento showcase website, built with Playwright and TypeScript. The tests cover key user flows, are containerized with Docker, and are configured to run in a Continuous Integration (CI) environment using GitHub Actions.

## Test Scenarios Covered

The test suite is organized into three main areas of functionality:

1.  **User Authentication (`tests/user-auth.spec.ts`)**
    *   **Successful Registration & Login:** Verifies that a new user can create an account, log out, and then log back in successfully.
    *   **Duplicate Email Registration:** Ensures an error is shown when a user tries to register with an email address that is already in use.
    *   **Password Mismatch:** Confirms that the registration form displays an error if the password and confirmation password fields do not match.

2.  **End-to-End Purchase Flow (`tests/e2e-purchase.spec.ts`)**
    *   **Guest User Purchase:** Simulates a complete purchase journey for a guest user. The test navigates to a product page, selects product options (size and color), adds the item to the cart, proceeds to checkout, fills in all required shipping information, selects a payment method, and verifies the final order confirmation.

3.  **Site Navigation (`tests/navigation.spec.ts`)**
    *   **Main Menu Navigation:** Clicks through each of the main links in the header navigation bar (`What's New`, `Women`, `Men`, etc.) and asserts that each link navigates to the correct URL and that the page title is as expected.

---

## Getting Started

### Prerequisites

*   [Node.js](https://nodejs.org/) (version 16 or higher)
*   [npm](https://www.npmjs.com/) (comes with Node.js)
*   [Docker](https://www.docker.com/) (for running tests in a containerized environment)

### Local Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd wallee-magento-tests
    ```

2.  **Install project dependencies:**
    This command reads the `package.json` file and installs the necessary libraries, primarily Playwright.
    ```bash
    npm install
    ```

3.  **Install Playwright browsers:**
    This command downloads the browser binaries (Chromium, Firefox, WebKit) that Playwright needs to run the tests locally.
    ```bash
    npx playwright install
    ```

---

## Running Tests

You can run the tests either locally on your machine or within a Docker container, which is the recommended method for CI environments.

### 1. Running Tests Locally

*   **Run all tests in headless mode:**
    This is the standard command for CI/CD pipelines. It runs tests in the background without a visible browser window.
    ```bash
    npm test
    # or
    npx playwright test
    ```

*   **Run all tests in headed mode:**
    Useful for debugging, as it opens a browser window to show the test execution in real time.
    ```bash
    npm run test:headed
    # or
    npx playwright test --headed
    ```

*   **Run a specific test file:**
    To focus on a single part of the application, you can target a specific test file.
    ```bash
    npx playwright test tests/e2e-purchase.spec.ts
    ```

### 2. Running Tests with Docker

The project includes a `Dockerfile` and a helper script (`run-tests.sh`) to simplify running tests in a consistent, containerized environment. This is the preferred way to run tests in CI.

*   **Execute the test script:**
    This script will automatically build the Docker image and run the tests inside the container.
    ```bash
    ./run-tests.sh
    ```

---

## Viewing the Test Report

After a test run completes, an HTML report is generated in the `playwright-report` directory.

*   **To view the report, run:**
    ```bash
    npm run report
    # or
    npx playwright show-report
    ```
    This will start a local web server and open the report in your default browser.

---

## Continuous Integration (CI)

This project is set up for Continuous Integration using **GitHub Actions**. The workflow is defined in `.github/workflows/playwright-ci.yml`.

**How it works:**
1.  **Trigger:** The workflow automatically runs on every `push` or `pull_request` to the `main` or `master` branches.
2.  **Environment:** It uses an `ubuntu-latest` runner.
3.  **Docker Build & Run:** The workflow builds the Docker image and runs the tests inside the container, exactly like the `run-tests.sh` script.
4.  **Artifact Upload:** Crucially, the workflow always uploads the `playwright-report` directory as an artifact. This means you can download and view the detailed HTML report for every CI run, even if the tests fail.

---

## Project Structure

```
.
├── .github/workflows/      # Contains the GitHub Actions CI workflow configuration.
├── pages/                  # Page Object Model files (e.g., HomePage.ts, CheckoutPage.ts).
├── playwright-report/      # Generated HTML report after test execution.
├── tests/                  # Contains all the test spec files (e.g., e2e-purchase.spec.ts).
├── utils/                  # Utility functions and test data generation.
├── Dockerfile              # Defines the container for running tests in an isolated environment.
├── package.json            # Project metadata and dependencies.
├── playwright.config.ts    # Playwright configuration file.
└── run-tests.sh            # A helper script to build the Docker image and run tests.
```
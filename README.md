# Cypress Login Automation Framework

A simple UI automation framework built with **Cypress** using the **Page Object Model (POM)** design pattern, **DRY (Don't Repeat Yourself)** principles, and a **Hybrid Framework** approach for maintainable and scalable test automation.

## Tech Stack

- Cypress
- JavaScript
- Node.js
- Page Object Model (POM)
- DRY Framework
- Cypress Fixtures
- Cypress Environment Variables

## Project Structure

```
cypress/
├── e2e/
│   └── login.cy.js
├── fixtures/
│   └── users.json
├── pages/
│   ├── LoginPage.js
│   └── DashboardPage.js
├── support/
│   ├── commands.js
│   └── e2e.js
cypress.config.js
package.json
README.md
```

## Features

- Login automation
- Page Object Model (POM)
- Reusable page methods
- Test data using fixtures
- Environment variable support
- Clean and maintainable code
- Assertions for UI validation
- Easy to extend for additional test cases

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project:

```bash
cd <repository-name>
```

Install dependencies:

```bash
npm install
```

## Running Tests

Open Cypress Test Runner:

```bash
npx cypress open
```

Run tests in headless mode:

```bash
npx cypress run
```

Run a specific spec:

```bash
npx cypress run --spec "cypress/e2e/login.cy.js"
```

## Test Scenario

- Launch the application
- Navigate to the Login page
- Enter valid credentials
- Click the Login button
- Verify successful login
- Validate Dashboard page

## Framework Design

This framework follows:

- **Page Object Model (POM)** for separating page locators and actions.
- **DRY Principle** to avoid duplicate code by creating reusable methods.
- **Hybrid Framework** combining POM, fixtures, reusable utilities, and environment configuration.

## Best Practices

- Reusable page classes
- Centralized locators
- Test data stored in fixtures
- Environment-specific configuration
- Readable and maintainable test scripts



## Author

**Shankar Das**

QA Automation Engineer

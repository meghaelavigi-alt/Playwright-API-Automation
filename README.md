# QA API Automation Project

A REST API automation framework developed using **Playwright and TypeScript** to validate API functionality, CRUD operations, authentication, and negative scenarios.

## Tech Stack

- **Language:** TypeScript
- **Automation Framework:** Playwright
- **Runtime:** Node.js
- **API:** Restful Booker
- **Reporting:** Playwright HTML Reporter
- **Version Control:** Git & GitHub

## Project Structure

```text
QA-API-Automation-Project/
│
├── package.json
├── playwright.config.ts
├── tsconfig.json
├── .gitignore
│
├── test-data/
│   └── api-test-data.ts
│
├── tests/
│   ├── test-01-get-api.spec.ts
│   ├── test-02-post-api.spec.ts
│   ├── test-03-put-api.spec.ts
│   ├── test-04-patch-api.spec.ts
│   ├── test-05-delete-api.spec.ts
│   └── test-06-negative-api.spec.ts
│
├── utils/
│   └── api-utils.ts
│
├── playwright-report/
└── test-results/
```

## API Test Coverage

| Test File | Scenarios |
|---|---|
| GET API | Retrieve all booking IDs and booking details by ID |
| POST API | Create a new booking and validate the response |
| PUT API | Update complete booking details |
| PATCH API | Partially update booking details |
| DELETE API | Delete a booking and verify deletion |
| Negative API | Validate invalid booking ID and invalid authentication |

## Framework Features

- CRUD operations using REST APIs.
- HTTP status code validation.
- Response body and header validation.
- Response time validation.
- Authentication token generation and handling.
- Reusable API utility functions.
- Centralized test data management.
- Positive and negative test scenarios.
- HTML test execution reports.

## Installation & Setup

**1. Clone the repository**

```bash
git clone https://github.com/meghaelavigi-alt/Playwright-API-Automation.git
```

**2. Navigate to the project directory**

```bash
cd Playwright-API-Automation
```

**3. Install dependencies**

```bash
npm install
```

## Test Execution

Run all API automation tests:

```bash
npm run test:api
```

Run the complete test suite:

```bash
npm test
```

Open the HTML execution report:

```bash
npm run report
```

Validate TypeScript:

```bash
npx tsc --noEmit
```

## API Documentation

Practice API used for automation:

[Restful Booker API Documentation](https://restful-booker.herokuapp.com/apidoc/index.html)

## Author

**Megha Elavigi**

QA Engineer | Playwright Automation | API Testing | TypeScript

[GitHub Repository](https://github.com/meghaelavigi-alt/Playwright-API-Automation)

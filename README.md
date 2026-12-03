# Restful Booker – QA Automation

## 1. Project Overview

This repository contains an automated testing solution for the **Restful Booker Platform**, developed using **Playwright and TypeScript**.

The purpose of this project is to automate the testing of the application's user interface and REST APIs to verify key application functionalities, authentication, data handling, and validation behaviour.

The automation framework covers both UI end-to-end testing and API testing. It also follows the Page Object Model (POM) design pattern to keep page interactions reusable and test code maintainable.

### Application Under Test

The application under test is the Restful Booker Platform, a Bed and Breakfast booking system developed for learning and practising software testing and test automation.

It consists of a React-based frontend and multiple backend REST services responsible for functionalities such as authentication, room management, and bookings.

The application is available through the following resources:

- Live application: https://automationintesting.online

- Application source code

  Restful Booker Platform – GitHub: https://github.com/mwinteringham/restful-booker-platform

- API documentation

  Restful Booker Platform – Postman: https://www.postman.com/automation-in-testing/restful-booker-collections/overview?sideView=agentMode

## 2. Technologies and Tools

| Technology | Purpose                            |
| ---------- | ---------------------------------- |
| Playwright | Browser automation and API testing |
| TypeScript | Programming language               |
| Node.js    | JavaScript runtime                 |
| npm        | Dependency management              |
| Git        | Version control                    |

## 3. Project Structure

```text
restful-booker-qa-automation/
│
├── tests/
│   ├── api/
│   │   ├── auth/
│   │   │   └── auth.spec.ts
│   │   └── rooms/
│   │       ├── room-create.spec.ts
│   │       └── room-get.spec.ts
│   │
│   ├── auth/
│   │   └── login.spec.ts
│   │
│   ├── booking/
│   │   └── create-booking.spec.ts
│   │
│   ├── rooms/
│   │   └── create-room.spec.ts
│   │
│   └── pages/
│       ├── HomePage.ts
│       ├── AdminLoginPage.ts
│       ├── RoomManagementPage.ts
│       └── BookingPage.ts
│
├── playwright.config.ts
├── package.json
├── package-lock.json
└── README.md
```

## 4. Test Coverage

### 4.1 API Testing

API tests in this project are to verify the application's backend and API endpoints independently of the browser interface and they are also used to cleanup created rooms and bookings after each test and verification.

**Authentication API tests**

- Verify the authentication service health endpoint.
- Authenticate using valid credentials through the frontend API.
- Authenticate directly through the backend authentication service.
- Validate an authenticated user.
- Verify that a logged-out token can no longer be validated.

**Room API tests**

- Retrieve all available rooms.
- Retrieve a room using its ID.
- Create a room using valid details.
- Verify room details after creation.
- Verify validation when the room price exceeds the maximum permitted value.
- Verify the appropriate HTTP status codes and error responses.

### 4.2 UI End-to-End Testing

UI tests interact with the application through the browser and verify functionality from the user's perspective.

**Admin authentication**

- Verify successful admin login.
- Verify login behaviour with an invalid username.
- Verify login behaviour with an invalid password.
- Verify login behaviour when credentials are empty.
- Verify that appropriate error messages are displayed.

The negative login scenarios use data-driven test definitions with `forEach()` to cover multiple credential combinations without duplicating the test implementation.

**Room management**

- Log in as an administrator.
- Navigate to room management.
- Create a room using valid details through the UI.
- Verify that the newly created room appears in the application.
- Verify validation when the room price exceeds the maximum permitted value.

**Customer room booking**

- Navigate to the room booking page.
- Select an available room.
- Open the reservation form.
- Enter customer details.
- Submit the reservation.
- Verify the booking confirmation.

## 5. Page Object Model (POM)

The project follows the Page Object Model design pattern.

Each page class contains reusable locators and methods for interacting with a particular application page.

For example:

- `HomePage.ts` – Home page navigation and admin login navigation.
- `AdminLoginPage.ts` – Admin login form interactions.
- `RoomManagementPage.ts` – Room creation form interactions.
- `BookingPage.ts` – Room selection and booking form interactions.

Test specifications use these page objects instead of repeatedly defining the same locators and interactions.

This improves code reuse, readability, and maintainability.

## 6. Test Data Management and Cleanup

The project uses automated cleanup to prevent test-created records from unnecessarily remaining in the application database.

**Room creation cleanup**

1. A room is created through the API or UI, depending on the test.
2. The room is identified using its unique test name.
3. Its room ID is retrieved from the room list API.
4. The room ID is stored for cleanup.
5. The `afterEach` hook sends a DELETE request using that ID.
6. The room list is checked to verify that the room has been removed.

**Booking cleanup**

The booking test captures the booking ID from the booking creation response. The `afterEach` hook uses this ID to delete the test-created booking.

Negative tests that do not successfully create records do not require record cleanup.

## 7. Configuration

The Playwright configuration is maintained in `playwright.config.ts`.

The configuration defines:

- Test directory.
- Browser projects.
- Base URL.
- Browser execution settings.
- Parallel test execution.
- HTML reporting.
- Trace collection on retries.
- Test timeouts and other execution settings.

The application endpoints used by the tests include:

| Service                        | URL                          |
| ------------------------------ | ---------------------------- |
| Frontend application           | `http://localhost:3003`      |
| Backend authentication service | `http://localhost:3004/auth` |

The backend authentication URL is configured through the `BACKEND_AUTH_URL` environment variable.

## 8. Running the Tests

### Prerequisites

Before running the tests, ensure that:

- Node.js and npm are installed.
- The Restful Booker application is running.
- The frontend is accessible at `http://localhost:3003`.
- The backend authentication service is accessible at `http://localhost:3004/auth`.
- The required environment variables are configured.

### Install dependencies

```bash
npm install
```

### Install Playwright browsers

```bash
npx playwright install
```

### Run all tests

```bash
npx playwright test
```

### Run tests using one worker

```bash
npx playwright test --workers=1
```

### Run a specific test directory

```bash
npx playwright test tests/api/
npx playwright test tests/auth/
npx playwright test tests/rooms/
npx playwright test tests/booking/
```

### Run a specific test file

```bash
npx playwright test tests/api/auth/auth.spec.ts
```

## 9. Design and Implementation Approach

The automation solution follows these principles:

- **Separation of concerns:** API tests, UI tests, and page objects are organised separately.
- **Reusability:** Common browser interactions are implemented in page object classes.
- **Maintainability:** Locators and page interactions are centralised.
- **Independent test execution:** Tests are designed to run independently wherever possible.
- **Test data cleanup:** Test-created records are removed after execution.
- **Validation:** Both successful and unsuccessful application behaviours are tested.
- **Data-driven testing:** Multiple test scenarios are covered using reusable test definitions.

## 10. Current Scope

The current implementation focuses on authentication, room management, room retrieval, and customer booking workflows.

The project can be extended with additional API coverage, UI scenarios, negative test cases, and other testing approaches as required.

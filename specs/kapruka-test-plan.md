# Kapruka QA Test Plan

## Application Overview

Kapruka smoke and login test plan covering homepage launch, navigation to the login form, and credential submission.

## Test Scenarios

### 1. Kapruka UI

**Seed:** `tests/seed.spec.ts`

#### 1.1. Launch home page and login

**File:** `tests/kapruka-login.spec.ts`

**Steps:**
  1. Open https://www.kapruka.com in a browser
    - expect: The homepage loads successfully and the title contains Kapruka
  2. Click the Login to Your Account link from the header
    - expect: The browser navigates to the account login page
  3. Verify the email, password, and login fields are visible
    - expect: The login form is displayed with the required fields
  4. Enter valid credentials and submit the form
    - expect: The user is either logged in or a clear validation/error message is shown

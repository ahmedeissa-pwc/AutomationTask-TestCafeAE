# TestCafe Automation Task – Login & Registration Scenarios

## 📌 Overview
This project contains automated test cases for a sample web application using **TestCafe** with **JavaScript**.  
It follows the **Page Object Model (POM)** design pattern for maintainability and scalability.  
Test results are reported using **Allure Report**, and test execution is recorded as videos.  

### ✅ Automated Test Cases
-Register User
-Login User with Correct Email and Password
-Login User with Incorrect Email and Password
-Logout User
-Register User with Existing Email


🏗️ Architecture and Design

-Page Object Model (POM) is used to abstract UI page interactions.
-Clear and meaningful naming conventions are followed.
-Assertions are used to validate expected outcomes.
-All test cases are end-to-end and rely on random data to avoid fixed inputs.
-Console logs indicate when each test case starts and finishes.

## 🗂 Project Structure
```
AutomationTask-TestCafe/
│── PageModel/              # Page Object Models
│── TestCases      /        # Test cases
│── package.config.ts       # testcafe configuration
│── package.json            # Dependencies and scripts
│── README.md               # Project documentation
│── allure-report/          # Generated Allure report (HTML)
│── videos/                 # Test execution recordings
```

---

## ⚙️ Setup Instructions

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (LTS recommended)
- npm (comes with Node.js)
- [Allure Commandline](https://docs.qameta.io/allure/) (to generate reports)  
  Install via npm:
  ```bash
  npm install -g allure-commandline --save-dev
  ```

### 2. Install Dependencies
From the project root, run:
```bash
npm install
```

---

## ▶️ Running the Tests
Run all tests:
```bash
npm install testcafe
```
```bash

npx testcafe chrome tests/automationTask.js --reporter allure --video

---

## 📊 Generating a New Allure Report

1. npm install -g allure-commandline --save-dev

2. npx testcafe chrome tests --reporter allure

3. allure generate allure-results --clean -o allure-report

4. allure open allure-report

5. allure generate --single-file allure-results --clean -o allure-report



---

## 🎥 Test Evidence
- **Videos:** All test executions are recorded and available in the `videos/` folder.  
- **Allure Report:** Detailed results (including steps, and failures) available in `allure-report/` or attached as `index.html`.  

---

## 🤝 Notes
- Tests are written using the **Page Object Model (POM)** for better reusability and clarity.  
- Allure report provides detailed visibility into:
  - Passed/Failed test cases
  - Execution steps

---

## 📌 Author
Ahmed Mahmoud Eissa  

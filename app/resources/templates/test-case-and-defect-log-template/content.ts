/*
 * Copy for /resources/templates/test-case-and-defect-log-template (Dec 2026 SEO task). British English.
 *
 * Accuracy rules:
 *   • Every "where" and every field named as part of the template must match the real workbook,
 *     version 2.0 (UK edition, 12 Dec 2026): public/resources/templates/files/test-case-and-defect-log-template.xlsx
 *     Sheets: About, Test cases (20 columns), Execution log (13), Defects (22), Summary, Definitions.
 *     Dropdown values below are copied from the workbook's data validation.
 *   • The workbook records results; it does not run tests. Say so wherever automation comes up.
 *   • Examples use the ShopWell online shop; never present them as a client project.
 *   • Links: published pages only (checked 12 Dec 2026). There is no dedicated QA/testing service page.
 */

export const TEST_SEO = {
  /** The layout appends " | ClickMasters". */
  title: "Test Case and Defect Log Template",
  description:
    "Free Excel test case and defect log template: test steps, expected results, an execution log, bug severity and priority, status tracking and a summary.",
  ogTitle: "Test Case and Defect Log Template (Excel)",
};

export const TOC = [
  { id: "test-case", label: "What is a test case?" },
  { id: "defect-log", label: "What is a defect log?" },
  { id: "included", label: "What’s included" },
  { id: "write-tests", label: "Writing test cases" },
  { id: "manage-defects", label: "Managing defects" },
  { id: "severity-priority", label: "Severity vs priority" },
  { id: "statuses", label: "Statuses" },
  { id: "example", label: "Example" },
  { id: "manual-automated", label: "Manual vs automated" },
  { id: "mistakes", label: "Common mistakes" },
  { id: "faq-heading", label: "FAQ" },
];

export const TC_FIELDS = [
  { name: "Test case ID", text: "A unique reference such as TC-001, used to link results and defects." },
  { name: "Test scenario", text: "The single behaviour being checked, e.g. sign in with an incorrect password." },
  { name: "Preconditions", text: "What must be true before step 1: accounts, data, settings." },
  { name: "Test data", text: "The exact values to use, so every run is the same." },
  { name: "Execution steps", text: "Numbered, one action per step, precise enough for someone new to follow." },
  { name: "Expected result", text: "What should happen, stated so that it can be checked objectively." },
  { name: "Actual result", text: "What did happen when the test was run." },
  { name: "Pass/fail status", text: "The outcome of the comparison, plus blocked or not applicable." },
  { name: "Tester and date", text: "Who ran it, when, and on which build and environment." },
];

export const DEFECT_FIELDS = [
  "Defect ID", "Title and description", "Steps to reproduce", "Expected behaviour", "Actual behaviour", "Severity",
  "Priority", "Environment", "Screenshots or evidence", "Assigned developer", "Current status", "Resolution and retesting",
];

export const SHEETS: { name: string; use: string; fields: string }[] = [
  { name: "About", use: "What the workbook is for, what each sheet does, a seven-step workflow and tips on IDs, evidence and automation.", fields: "Guidance only" },
  { name: "Test cases", use: "One row per test case with its latest result. Status is a dropdown and colour coded.", fields: "Test ID, module/feature, requirement ID, test scenario, test type, approach (manual/automated), priority, preconditions, test data, test steps, expected result, actual result, status, build, environment, tested by, date executed, defect ID(s), evidence link, notes" },
  { name: "Execution log", use: "One row each time a test is run, so the history across builds and test cycles is kept.", fields: "Run ID, test ID, test cycle/release, build, environment, approach, executed by, date, result, observations, defect ID(s), evidence link, notes" },
  { name: "Defects", use: "One row per defect, from logging to verified fix. Severity, priority and status are dropdowns.", fields: "Defect ID, summary, module, test ID, requirement ID, description, steps to reproduce, expected, actual, severity, priority, status, environment, build found in, evidence link, reported by, date reported, assigned to, fixed in build, retested by, date closed, resolution notes" },
  { name: "Summary", use: "Calculated automatically from the other sheets.", fields: "Test cases by status, executed %, pass rate, open defects by severity × priority, defects by status, and release checks (open Critical/High, awaiting retest, reopened, blocked, not run)" },
  { name: "Definitions", use: "Agreed meanings for every dropdown value, with examples.", fields: "Test case statuses, severity levels, priority levels and defect statuses" },
];

export const FEATURES = [
  "Dropdowns for test type, approach, priority, status, severity and defect status",
  "Colour coding for results, severity and defect status",
  "Notes on each column heading explaining what to enter",
  "Frozen header rows and Excel tables for filtering and sorting",
  "Worked examples for an online shop: sign-in, registration, password reset, basket, checkout and accessibility",
  "Print set-up: A4 landscape, header row repeated on every page",
];

export const OPTIONAL_FIELDS = [
  "Estimated and actual execution time, if you plan test effort",
  "Root cause category for defects, to spot patterns",
  "Linked automated test name or ID, if you report automation coverage by case",
  "Customer impact or affected users, for production incidents",
];

export const WRITE_STEPS = [
  { title: "Understand the requirement", text: "Read the requirement or acceptance criteria and ask about anything ambiguous before writing tests." },
  { title: "Identify the functionality to test", text: "List the behaviours, including error paths, limits and permissions, not just the happy path." },
  { title: "Define a clear test scenario", text: "One behaviour per test case: “Register with an email already in use”." },
  { title: "Establish preconditions", text: "State what must exist first: “customer@example.com is already registered”." },
  { title: "Prepare test data", text: "Give exact values, using test accounts and test cards, never real personal data." },
  { title: "Write reproducible steps", text: "Number them and keep one action per step: “1. Open Create account 2. Enter the existing email…”." },
  { title: "Define expected results", text: "Make them observable: “message explains the email is already registered; no duplicate account created”." },
  { title: "Execute the test", text: "Follow the steps exactly on a named build and environment." },
  { title: "Record actual results", text: "Write what happened, and attach evidence when it differs from the expected result." },
  { title: "Update the test status", text: "Set Passed, Failed or Blocked, and link any defect raised." },
];

export const TEST_EXAMPLES = [
  { area: "User sign-in", text: "Valid sign-in, incorrect password, account lock after repeated failures, and the error being announced to screen readers." },
  { area: "Registration", text: "Valid details, an email already in use, password policy and the verification email." },
  { area: "Product checkout", text: "Successful payment with a test card, discount codes, declined payments and keyboard-only completion." },
  { area: "Password reset", text: "Requesting a link, the same message whether or not the email exists, and links that cannot be reused." },
];

export const DEFECT_STEPS = [
  { title: "Identify unexpected behaviour", text: "Compare the actual result with the expected result or requirement." },
  { title: "Reproduce the issue", text: "Repeat it from a known starting point and note how often it happens." },
  { title: "Record the affected functionality", text: "Name the module or feature and link the test case and requirement." },
  { title: "Document expected and actual results", text: "State both plainly, without blame or guesswork about the cause." },
  { title: "Attach supporting evidence", text: "Screenshots, a short recording, console or server logs, with personal data removed." },
  { title: "Assign severity and priority", text: "Severity for impact, priority for fix order, using agreed definitions." },
  { title: "Assign to the responsible developer", text: "Triage confirms the defect is valid and gives it an owner." },
  { title: "Track the resolution", text: "Update the status as it moves through the workflow and record the build containing the fix." },
  { title: "Retest the fix", text: "Re-run the original test, and nearby tests, on the fixed build." },
  { title: "Close or reopen", text: "Close only after a passed retest; reopen with new evidence if it still fails." },
];

export const SEVERITY_ROWS: string[][] = [
  ["Critical", "Application-wide failure, data loss or corruption, a security breach, or a core function unusable with no workaround", "Payment is taken but no order is created"],
  ["High", "Major functionality unavailable or giving wrong results, with no reasonable workaround", "New customers cannot register"],
  ["Medium", "Functionality impaired, but a workaround exists or only some users are affected", "An error message is not announced to screen readers"],
  ["Low", "Minor visual, text or usability issue with little impact", "A button is misaligned by a few pixels"],
];

export const SEV_VS_PRI: string[][] = [
  ["Question it answers", "How bad is the impact?", "How soon should we fix it?"],
  ["Who usually sets it", "The tester, based on observed impact", "The product owner or team, at triage"],
  ["Based on", "Effect on functionality, data, security and users", "Business value, deadlines, risk and available effort"],
  ["Changes over time?", "Rarely; the impact stays the same", "Often; it shifts with release plans and priorities"],
  ["In this template", "Critical, High, Medium, Low", "P1 (fix first) to P4"],
];

export const TC_STATUSES = [
  { name: "Not run", text: "Not yet executed in this cycle." },
  { name: "Passed", text: "Actual result matched the expected result." },
  { name: "Failed", text: "Actual result differed; a defect should be logged." },
  { name: "Blocked", text: "Could not be run because of an environment, data or defect dependency." },
  { name: "Not applicable", text: "Does not apply to this release or configuration." },
];

export const DEFECT_STATUSES = [
  { name: "New", text: "Logged, awaiting triage." },
  { name: "Open", text: "Confirmed as valid." },
  { name: "Assigned", text: "Owned by a developer." },
  { name: "In progress", text: "Being fixed." },
  { name: "Fixed", text: "Fix delivered in a build." },
  { name: "Retest", text: "Ready for the tester to verify." },
  { name: "Reopened", text: "Retest failed or the issue returned." },
  { name: "Closed", text: "Fix verified by a passed retest." },
  { name: "Rejected", text: "Not a defect, cannot be reproduced or out of scope." },
  { name: "Duplicate", text: "Already logged under another ID." },
  { name: "Deferred", text: "Valid, but postponed to a later release." },
];

export const EXAMPLE_TC: string[][] = [
  ["Test case ID", "TC-009"],
  ["Scenario", "Complete checkout with a valid test card"],
  ["Preconditions", "Customer signed in; basket contains one item"],
  ["Test steps", "1. Open the basket and select Checkout  2. Enter a delivery address  3. Pay with the payment provider’s sandbox test card  4. Confirm"],
  ["Expected result", "Confirmation page shows an order number; confirmation email sent; stock reduced by one"],
  ["Actual result", "Payment taken, but the confirmation page shows a server error and no email is sent"],
  ["Status", "Failed (defect BUG-003)"],
];

export const EXAMPLE_DEFECT: string[][] = [
  ["Defect ID", "BUG-003 (raised by TC-009)"],
  ["Summary", "Checkout: confirmation page error after successful payment"],
  ["Steps to reproduce", "1. Sign in as customer@example.com  2. Add product ABC-1 to the basket  3. Check out and pay with the sandbox test card"],
  ["Severity", "Critical (payment taken, no confirmation)"],
  ["Priority", "P1"],
  ["Status", "Fixed in build 1.4.1 → Retest → Closed after the retest passed"],
];

export const MANUAL_VS_AUTO: string[][] = [
  ["Test execution", "A tester follows the written steps by hand", "A test framework or CI pipeline runs scripted tests; the workbook does not run them"],
  ["Evidence collection", "Screenshots, recordings and notes captured by the tester", "Reports, logs and screenshots produced by the tool; link to them"],
  ["Recording results", "Tester enters the actual result and status", "Record the suite or job, build and result, or summarise from the tool’s report"],
  ["Regression testing", "Selected cases re-run before release; time-consuming at scale", "Suites re-run on every change; manual effort goes to new or exploratory testing"],
  ["Maintaining scenarios", "Update steps and expected results when behaviour changes", "Update the test code and keep the documented scenario in step with it"],
  ["Best suited to", "Exploratory, usability, accessibility and one-off checks", "Stable, repetitive, high-value checks run often"],
];

export const AUDIENCES = [
  { who: "Software testers and QA engineers", text: "Write repeatable test cases and log defects that developers can act on." },
  { who: "Test leads", text: "Track coverage, pass rate and open defects across test cycles." },
  { who: "Software developers", text: "Reproduce defects quickly and see when a fix has been verified." },
  { who: "Project managers and product owners", text: "Set priorities and make release decisions from the Summary sheet." },
  { who: "Startup development teams", text: "Bring structure to testing without buying a test management tool." },
  { who: "Software development companies", text: "Share consistent test evidence with clients before acceptance." },
  { who: "Internal IT departments", text: "Test changes, upgrades and integrations before they reach staff." },
];

export const USE_STEPS = [
  "Download the Excel workbook and open the About sheet.",
  "Review the columns on each sheet; hover over a heading to see what to enter.",
  "Agree the Definitions sheet with your team, then delete the ShopWell example rows.",
  "Create unique test case IDs and record scenarios, steps and expected results.",
  "Execute tests and record each run in the Execution log, then update the latest status.",
  "Log defects with reproducible steps, evidence, severity and priority.",
  "Update defect status as fixes are delivered, and record the fixed build.",
  "Retest, then close or reopen, and keep both sheets current for the next cycle.",
];

export const MISTAKES = [
  { title: "Writing vague test steps", fix: "Use numbered steps with one action each and exact data, so anyone gets the same result." },
  { title: "Missing expected results", fix: "Without one, a test cannot pass or fail. Write it before executing the test." },
  { title: "Using duplicate test IDs", fix: "Use one pattern (TC-001) and never reuse an ID, even after deleting a test." },
  { title: "Defects without reproduction steps", fix: "Include steps, data, environment and build; a developer who cannot reproduce it cannot fix it." },
  { title: "Confusing severity with priority", fix: "Set impact and fix order separately, using written definitions." },
  { title: "Closing defects without retesting", fix: "Close only after the original test passes on the fixed build, and record who retested it." },
  { title: "Failing to keep test evidence", fix: "Link screenshots, recordings or reports, especially for failures and sign-off." },
  { title: "Leaving test records outdated", fix: "Update test cases when requirements change, and retire tests that no longer apply." },
];

export const FAQS: { q: string; a: string[] }[] = [
  { q: "What is a test case and defect log template?", a: ["It is a ready-made structure for planning and recording software tests and the defects they find. This one is an Excel workbook with linked sheets for test cases, an execution log and defects, plus a summary that calculates progress automatically."] },
  { q: "What should a software test case include?", a: ["A unique ID, the scenario being tested, preconditions, test data, numbered steps and an expected result. When it is run, add the actual result, status, tester, date, build and environment, and link any defect raised."] },
  { q: "What information should be recorded in a defect log?", a: ["A defect ID, short summary, steps to reproduce, expected and actual results, severity, priority, environment and build, evidence, the person assigned, the current status and how it was resolved and retested."] },
  { q: "What is the difference between a bug and a defect?", a: ["In everyday use the terms are interchangeable. Some teams use “defect” for any deviation from a requirement found during testing, and “bug” for a fault in the code. What matters is using one term consistently in your log."] },
  { q: "What is the difference between defect severity and priority?", a: ["Severity describes the impact of the defect on the system or its users. Priority describes how soon the team will fix it. A minor spelling error on a launch page can be high priority but low severity."] },
  { q: "What are the common test case execution statuses?", a: ["Not run, Passed, Failed, Blocked and Not applicable. Some teams add statuses such as In progress or Skipped; whatever you use, define each one so it is applied consistently."] },
  { q: "How do testers document failed test cases?", a: ["Record the actual result against the expected one, set the status to Failed, attach evidence and log a defect with steps to reproduce. Enter the defect ID on the test case so the two records stay linked, then retest when the fix arrives."] },
  { q: "Can this template be used for manual and automated software testing?", a: ["Yes, for recording. Each test case and run can be marked manual or automated, and you can link to automated test reports. The workbook does not run tests: automated tests are executed by your test framework or CI pipeline."] },
];

export const RELATED = [
  { label: "How to write a software requirements specification", href: "/resources/guides/software-requirements-specification-guide", kind: "Guide" },
  { label: "Software requirements specification template", href: "/resources/templates/software-requirements-specification-template", kind: "Template" },
  { label: "Software project scope document template", href: "/resources/templates/software-project-scope-document-template", kind: "Template" },
  { label: "Software architecture document template", href: "/resources/templates/software-architecture-document-template", kind: "Template" },
  { label: "API documentation template", href: "/resources/templates/api-documentation-template", kind: "Template" },
  { label: "Product launch checklist", href: "/resources/templates/product-launch-checklist", kind: "Template" },
  { label: "How to publish an app", href: "/resources/guides/how-to-publish-an-app", kind: "Guide" },
];

export const SERVICES = [
  { title: "Software development services", href: "/services/software-development" },
  { title: "Custom software development", href: "/services/software-development/custom-software-development" },
  { title: "Web application development", href: "/services/software-development/web-application-development" },
  { title: "Mobile app development", href: "/services/software-development/mobile-app-development" },
];

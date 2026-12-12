## Playwright vs. @playwright/test

* **`playwright` (Core Package):** The low-level browser automation library. It launches browsers (Chromium, Firefox, WebKit), manages browser contexts/pages, and executes actions (clicks, typing, navigation). It does not include a test runner, assertions, or reporting out of the box—you would have to pair it with a third-party framework like Jest or Mocha.
* **`@playwright/test` (Test Runner Package):** Built on top of the core `playwright` library specifically for end-to-end testing. It provides the `test()` and `expect()` functions, automatic browser/context lifecycle fixtures (`{ page }`), parallel test execution, auto-waiting assertions, retries, and built-in HTML/trace reporting.

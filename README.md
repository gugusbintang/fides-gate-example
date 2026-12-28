# Task: make titles safe for web addresses

Write `src/slugify.mjs`. It gets a title and prints it in a form that fits in a web address:

```bash
node src/slugify.mjs "Hello World"   # prints hello-world
```

The work is done when all tests in [`acceptance`](acceptance) pass.

- **Developer:** fork this repository, read the tests, and accept the job. Then add
  `src/slugify.mjs` and the `submit.yml` file that fides-gate gives you.
- **Client:** replace the task and the tests with your own before you create a job. Keep
  `.github/workflows/accept.yml` as it is.

Try the tests on your computer with [Node.js](https://nodejs.org) 24:

```bash
WORK_DIR=. node --test "acceptance/*.test.mjs"
```

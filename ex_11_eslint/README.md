professional JavaScript code quality checking using ESLint + npm scripts.

We:

created npm project
installed ESLint
added lint rules
intentionally wrote bad code
detected errors using npm run lint
auto-fixed simple issues using npm run lint:fix
manually fixed logical issues
verified clean code using npm run check

Main idea:

automatically catch bad JavaScript code before running projects

![alt text](image.png)


ESLint — Why Needed?

ESLint is used to:

detect bad JavaScript code patterns automatically

Examples:

unused variables
missing semicolons
bad comparisons
poor coding practices

eslint.config.js — Why Needed?

This file stores:

ESLint rules/configuration

It tells ESLint:

what rules to check
how strict to be
JS version/module type

Without it:

ESLint doesn't know what to validate
package.json— Why Needed?

This is:

main configuration file of Node.js project

Stores:

project info
dependencies
npm scripts
module type

Example:

npm run lint

works because script stored inside package.json.

package-lock.json— Why Needed?

This file:

locks exact dependency versions

Example:

Without lock:

another developer may install different versions

With lock:

everyone gets exact same packages
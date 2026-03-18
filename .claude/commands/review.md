Review the following code for security vulnerabilities, performance issues, and error handling gaps: $ARGUMENTS

Check for:
1. **Security** — injection, hardcoded secrets, missing auth, unsafe deserialization
2. **Performance** — N+1 queries, unnecessary allocations, blocking operations
3. **Error handling** — uncaught exceptions, missing validation, silent failures
4. **Best practices** — TypeScript strict mode issues, unused variables, code smells

For each issue found, provide:
- Severity (critical / warning / info)
- File and line number
- What's wrong and why it matters
- Suggested fix with code snippet

# Grunt Sass Learning Project

A learning project demonstrating Grunt task automation with Sass compilation and file concatenation.

## Features

- ✅ Sass compilation using Grunt
- ✅ File concatenation
- ✅ ESLint code quality checks
- ✅ Prettier code formatting
- ✅ TypeScript type checking (via JSDoc)
- ✅ Mocha test framework
- ✅ GitHub Actions CI/CD pipeline

## Setup

```bash
npm install
```

## Available Scripts

- `npm test` - Run tests with Mocha
- `npm run lint` - Check code quality with ESLint
- `npm run lint:fix` - Auto-fix ESLint issues
- `npm run type-check` - Check types with TypeScript
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check if code is formatted

## CI/CD

This project uses GitHub Actions for continuous integration. On every push and pull request to master:

- Code is linted with ESLint
- Code formatting is checked with Prettier
- TypeScript type checking is performed
- All tests are run
- The project is built to ensure no errors

The pipeline runs on Node.js versions 18.x, 20.x, and 22.x to ensure compatibility.

## Development

1. Make changes to the code
2. Run `npm run lint:fix` to fix linting issues
3. Run `npm run format` to format code
4. Run `npm test` to ensure tests pass
5. Commit and push - CI will run automatically

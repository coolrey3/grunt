# Grunt Build System

A simple Grunt-based build system for concatenating JavaScript and CSS files.

## Features

- **JavaScript concatenation**: Combines multiple JS files into a single build
- **CSS concatenation**: Merges CSS files into a single stylesheet
- **File watching**: Automatically rebuilds on file changes
- **CI/CD Pipeline**: Automated testing, linting, and type checking
- **Code Quality**: ESLint for linting, Prettier for formatting, TypeScript for type checking

## Installation

```bash
npm install
```

## Usage

### Build and Watch

```bash
npm start
# or
grunt
```

This will:

- Concatenate JS files from `grunt/js/` into `build/JS/Scripts.js`
- Concatenate CSS files from `grunt/css/` into `build/CSS/Styles.css`
- Watch for changes and rebuild automatically

### Development Scripts

```bash
# Run linting
npm run lint

# Fix linting issues automatically
npm run lint:fix

# Check code formatting
npm run format:check

# Format code
npm run format

# Run type checking
npm run type-check

# Run all CI checks locally
npm run ci
```

## CI/CD Pipeline

This project uses GitHub Actions for continuous integration. The pipeline runs on:

- Every push to `master` or `main` branch
- Every pull request to `master` or `main` branch

### Pipeline Steps

1. **Linting** (ESLint): Checks code for syntax and style issues
2. **Formatting** (Prettier): Verifies code formatting consistency
3. **Type Checking** (TypeScript): Validates JavaScript code with JSDoc type hints
4. **Testing**: Runs test suite (currently placeholder)
5. **Multi-version testing**: Tests on Node.js 18, 20, and 22

### Status Badges

The CI pipeline must pass before merging pull requests. Check the Actions tab for build status.

## Project Structure

```
.
├── grunt/
│   ├── js/          # Source JavaScript files
│   └── css/         # Source CSS files
├── build/
│   ├── JS/          # Compiled JavaScript
│   └── CSS/         # Compiled CSS
├── .github/
│   └── workflows/   # CI/CD configuration
├── Gruntfile.js     # Grunt configuration
└── package.json     # Dependencies and scripts
```

## Code Quality Tools

### ESLint

Configured to use ES2021 standards with CommonJS modules. Linting rules are defined in `.eslintrc.json`.

### Prettier

Code formatting is enforced using Prettier. Configuration is in `.prettierrc.json`.

### TypeScript

Type checking is enabled for JavaScript files using TypeScript's `checkJs` mode. This provides type safety without converting to TypeScript. Configuration is in `tsconfig.json`.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Run `npm run ci` to verify all checks pass locally
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

All pull requests must pass the CI pipeline before merging.

## License

ISC

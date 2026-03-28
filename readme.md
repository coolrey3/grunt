# Grunt/Sass Learning Project

A learning project demonstrating Grunt task automation with Sass compilation and file concatenation.

## Overview

This project uses Grunt to automate common development tasks:
- **File Concatenation**: Combines multiple JavaScript and CSS files
- **Sass Compilation**: Compiles Sass files to CSS
- **Watch Tasks**: Automatically runs tasks when files change

## Prerequisites

- Node.js (v12 or higher recommended)
- npm (comes with Node.js)

## Installation

```bash
npm install
```

## Usage

### Run Default Tasks

```bash
npx grunt
```

This will:
1. Concatenate JavaScript files from `./grunt/js/` into `build/JS/Scripts.js`
2. Concatenate CSS files from `./grunt/css/` into `build/CSS/Styles.css`
3. Watch for changes and automatically re-run tasks

### Available Tasks

- `grunt concat` - Concatenate JavaScript and CSS files
- `grunt concat:js` - Concatenate only JavaScript files
- `grunt concat:css` - Concatenate only CSS files
- `grunt watch` - Watch files for changes

## Project Structure

```
.
├── grunt/
│   ├── js/          # Source JavaScript files
│   └── css/         # Source CSS files
├── build/
│   ├── JS/          # Compiled JavaScript output
│   └── CSS/         # Compiled CSS output
├── Gruntfile.js     # Grunt configuration
└── package.json     # Project dependencies
```

## Development

### Linting

```bash
npm run lint
```

### Testing

```bash
npm test
```

## License

ISC

## Repository

[https://github.com/coolrey3/grunt](https://github.com/coolrey3/grunt)

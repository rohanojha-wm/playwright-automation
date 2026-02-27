# Playwright Automation

Web automation project using Playwright with TypeScript.

## Setup

```bash
npm install
npx playwright install
```

## Usage

### Run automation scripts
```bash
npx ts-node src/example-automation.ts
```

### Run tests
```bash
npm test
```

### Run tests in headed mode (see the browser)
```bash
npm run test:headed
```

### Interactive test UI
```bash
npm run test:ui
```

### Record new tests (codegen)
```bash
npm run codegen
```

## Project structure

- `src/` - Standalone automation scripts
- `tests/` - Playwright test files (*.spec.ts)
- `screenshots/` - Screenshots from automation (created automatically)

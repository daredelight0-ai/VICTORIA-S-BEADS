# beads

Lightweight project for working with bead patterns, simulations, and utilities. Includes simple examples, a development workflow, and test coverage to get you started quickly.

## Features
- Pattern generation and parsing
- Simple visualizer for console/HTML
- Utility functions for manipulation and export
- CLI for quick operations

## Getting started

### Prerequisites
- Node.js 16+ (or adjust to your runtime)
- npm or yarn

### Install
Clone the repo and install dependencies:
```bash
git clone <repo-url> beads
cd beads
npm install
```

## Usage
Run the CLI:
```bash
# list available commands
npm run start -- --help

# generate a pattern
npm run start -- generate --size 10 --output pattern.json

# visualize in the console
npm run start -- show --input pattern.json
```

If the project is a library, import functions:
```js
import { generatePattern, renderToConsole } from 'beads';

const pattern = generatePattern({ size: 10 });
renderToConsole(pattern);
```

## Development
Run the dev server or build:
```bash
npm run dev
npm run build
```

Project layout:
```
/src        # source code
/bin        # CLI entry
/examples   # example inputs and outputs
/tests      # unit/integration tests
/README.md  # this file
```

## Testing
Run tests with:
```bash
npm test
```
Aim for clear unit tests around pattern generation and rendering.

## Contributing
1. Fork the repository
2. Create a feature branch
3. Open a pull request with a clear description and tests

Follow existing coding style and include tests for new behavior.

## License
Specify a license (e.g., MIT). Add a LICENSE file at the project root.

## Contact
For questions or issues, open an issue in the repository.
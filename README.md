# LaTeX Math Preview App

A simple, lightweight Angular web application for previewing LaTeX math expressions in real-time using KaTeX.

## Features

- ✨ Real-time LaTeX rendering as you type
- 🛡️ Safe error handling for invalid LaTeX syntax
- 📱 Responsive design for desktop and mobile devices
- ⚡ Fast and lightweight
- 🎨 Clean, modern UI
- ✅ Comprehensive test coverage

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open your browser and navigate to `http://localhost:4200`

### Building for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

### Running Tests

```bash
npm test
```

## Usage

1. Type LaTeX math expressions in the input field
2. See the rendered math appear in the preview section in real-time
3. Click example buttons to try common LaTeX expressions
4. Invalid LaTeX will show clear error messages

### Supported LaTeX Features

- Fractions: `\frac{a}{b}`
- Powers: `x^2`, `e^{-x}`
- Roots: `\sqrt{x}`, `\sqrt[n]{x}`
- Integrals: `\int_0^\infty e^{-x} dx`
- Summations: `\sum_{i=1}^{n} i`
- Greek letters: `\alpha`, `\beta`, `\gamma`
- Equations: `x^2 + y^2 = r^2`

## Project Structure

```
src/
├── app/
│   ├── app.component.ts      # Main component logic
│   ├── app.component.html    # Component template
│   ├── app.component.css     # Component styles
│   └── app.component.spec.ts # Component tests
├── main.ts                    # Application entry point
├── index.html                 # HTML template
└── styles.css                 # Global styles
```

## Technologies Used

- **Angular 17+** - Modern Angular framework with standalone components
- **KaTeX** - Fast math typesetting library
- **RxJS** - Reactive programming for debouncing input
- **TypeScript** - Type-safe JavaScript
- **Jasmine & Karma** - Testing framework

## Error Handling

The app safely handles:
- Unclosed braces
- Invalid LaTeX commands
- Malformed expressions
- Empty or whitespace-only input

All errors are displayed with clear, user-friendly messages.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

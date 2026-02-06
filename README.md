# project-1-js-toolkit

# JavaScript Utility Toolkit

## Overview

A collection of reusable JavaScript utility functions for common programming tasks including string manipulation, array operations, and numeric calculations.

## Features

- 8 utility functions across 3 categories
- Error handling for invalid inputs
- Interactive demo page included
- Consistent code formatting

## Installation & Usage

1. Clone the repository
2. Open `index.html` in any web browser
3. Use the interactive demo to test all functions
4. Include `utils.js` in your project to use the utilities

## Functions Documentation

### String Utilities

#### `normalizeWhitespace()`

Cleans extra spaces from text (trims and removes multiple spaces).

```javascript
normalizeWhitespace("  Hello    world!  "); // Returns "Hello world!"
```

#### `toSnakeCase()`

Converts text to snake_case format (lowercase with underscores).

```javascript
toSnakeCase("Hello World Example"); // Returns "hello_world_example"
```

#### `isValidEmail()`

Basic email format validation (heuristic check).

```javascript
isValidEmail("test@example.com"); // Return "it's a valid email"
```

#### `removeDuplicates()`

Removes duplicate values from an array.

```javascript
removeDuplicates([1, 2, 2, 3, 3, 3]); // Returns [1, 2, 3]
```

#### `flattenArray()`

Flattens nested arrays (shallow, one level deep).

```javascript
flattenArray([
  [1, 2],
  [3, 4],
]); // Returns [1, 2, 3, 4]
```

#### `arrayStats()`

Calculates statistics for numeric arrays.

```javascript
arrayStats([1, 2, 3, 4, 5]); // Returns min: 1, max: 5, average: 3
```

#### `clampNumber()`

Restricts a number to a specified range.

```javascript
clampNumber(15, 0, 10); // Returns 10
clampNumber(5, 0, 10); // Returns 5
```

#### `generateRange()`

Generates a sequence of numbers.

```javascript
generateRange(1, 5); // Returns [1, 2, 3, 4, 5]
generateRange(0, 10, 2); // Returns [0, 2, 4, 6, 8, 10]
```

## Demo Page

Open `index.html` in any web browser

## Project Structure

project-1-js-toolkit/
├── utils.js
├── index.html
├── styles.css
├── README.md

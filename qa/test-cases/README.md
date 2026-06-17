# Calculator QA Test Cases

Comprehensive manual test suite for the Calculator application (`/src/components/Calculator.tsx`).

## Scope

This suite validates calculator state management (input string, current value, operator memory), arithmetic handlers (digits, operators, decimal, negative toggle, clear, delete, equals), input validation, error handling, and UI/UX behavior.

## Test Categories

| File | Category | Test ID Prefix | Count |
|------|----------|----------------|-------|
| [functional-tests.md](./functional-tests.md) | Functional | `FUNC` | 30 |
| [regression-tests.md](./regression-tests.md) | Regression | `REG` | 20 |
| [boundary-tests.md](./boundary-tests.md) | Boundary | `BND` | 20 |
| [negative-tests.md](./negative-tests.md) | Negative | `NEG` | 20 |
| [ui-ux-tests.md](./ui-ux-tests.md) | UI/UX | `UIUX` | 30 |

**Total test cases: 120**

## Test Case Format

Each test case includes:

- **Test ID** — Unique identifier
- **Title** — Short description of what is verified
- **Preconditions** — Required starting state
- **Steps** — Numbered actions
- **Expected Result** — Observable outcome
- **Priority** — `P0` (critical), `P1` (high), `P2` (medium), `P3` (low)

## Priority Definitions

| Priority | Meaning |
|----------|---------|
| P0 | Blocker — core calculation or safety path; must pass before release |
| P1 | High — important user workflow or validation rule |
| P2 | Medium — secondary behavior, polish, or non-critical edge case |
| P3 | Low — cosmetic, nice-to-have, or rare scenario |

## Application Under Test

- **Component:** `Calculator.tsx`
- **Entry point:** `App.tsx` renders the calculator with title "Calculator"
- **Supported operations:** Addition (`+`), subtraction (`−`), multiplication (`×`), division (`÷`)
- **Controls:** Digits `0`–`9`, decimal (`.`), sign toggle (`±`), clear (`C`), delete (`⌫`), equals (`=`)

## Out of Scope (This Release)

- Scientific functions, history persistence, localization, keyboard shortcuts (unless noted as accessibility expectation)
- Performance benchmarking below 200ms (covered at a high level in UI/UX only)

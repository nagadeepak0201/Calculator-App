# Negative Test Cases — Calculator

Invalid inputs, error conditions, and scenarios where the application must reject or gracefully handle misuse.

---

## NEG-001 — Division by zero via equals

| Field | Value |
|-------|-------|
| **Test ID** | NEG-001 |
| **Title** | Direct division by zero shows error |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `8`<br>2. Press `÷`<br>3. Press `0`<br>4. Press `=` |
| **Expected Result** | Input shows `Error` with red error styling. Result area shows "Cannot divide by zero" in red. Operator memory cleared |
| **Priority** | P0 |

---

## NEG-002 — Division by zero with decimal zero

| Field | Value |
|-------|-------|
| **Test ID** | NEG-002 |
| **Title** | Division by `0.0` triggers divide-by-zero error |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `5`<br>2. Press `÷`<br>3. Press `0`<br>4. Press `.`<br>5. Press `0`<br>6. Press `=` |
| **Expected Result** | Error displayed: input `Error`, message "Cannot divide by zero" |
| **Priority** | P0 |

---

## NEG-003 — Multiple decimal points in one number

| Field | Value |
|-------|-------|
| **Test ID** | NEG-003 |
| **Title** | Second decimal point in same operand is rejected |
| **Preconditions** | Input displays `3.14` |
| **Steps** | 1. Press `.` |
| **Expected Result** | Input remains `3.14`. No second decimal added |
| **Priority** | P0 |

---

## NEG-004 — Multiple decimals after leading decimal entry

| Field | Value |
|-------|-------|
| **Test ID** | NEG-004 |
| **Title** | Repeated decimal on `0.5` is ignored |
| **Preconditions** | Input displays `0.5` |
| **Steps** | 1. Press `.` twice |
| **Expected Result** | Input remains `0.5` |
| **Priority** | P1 |

---

## NEG-005 — Consecutive operators without operand between

| Field | Value |
|-------|-------|
| **Test ID** | NEG-005 |
| **Title** | Multiple operators in a row replace rather than append |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `5`<br>2. Press `+`<br>3. Press `−`<br>4. Press `×`<br>5. Press `÷` |
| **Expected Result** | Expression shows `5 ÷` (last operator only). Input remains `5`. No malformed expression like `5 + − × ÷` |
| **Priority** | P0 |

---

## NEG-006 — Operator immediately after equals without new digits

| Field | Value |
|-------|-------|
| **Test ID** | NEG-006 |
| **Title** | Operator after result uses computed value as left operand |
| **Preconditions** | Result `10` from `7 + 3 =` |
| **Steps** | 1. Press `÷`<br>2. Press `0`<br>3. Press `=` |
| **Expected Result** | Error displayed for `10 ÷ 0`. Confirms result was used (not invalid empty operand) |
| **Priority** | P1 |

---

## NEG-007 — Equals with only first operand entered

| Field | Value |
|-------|-------|
| **Test ID** | NEG-007 |
| **Title** | Equals with operator but no second operand |
| **Preconditions** | User pressed `5 +` (waiting for operand, input shows `0` or prior state) |
| **Steps** | 1. Press `=` |
| **Expected Result** | Calculation uses current input value (e.g., `5 + 0 = 5` or behavior consistent with `waitingForOperand` state). No crash |
| **Priority** | P2 |

---

## NEG-008 — Sign toggle during error state

| Field | Value |
|-------|-------|
| **Test ID** | NEG-008 |
| **Title** | ± cannot clear or modify error |
| **Preconditions** | Calculator in error state |
| **Steps** | 1. Press `±` |
| **Expected Result** | Input remains `Error`. Error message unchanged |
| **Priority** | P1 |

---

## NEG-009 — Operator press during error state

| Field | Value |
|-------|-------|
| **Test ID** | NEG-009 |
| **Title** | Arithmetic operators blocked during error |
| **Preconditions** | Calculator in error state |
| **Steps** | 1. Press each of `+`, `−`, `×`, `÷` |
| **Expected Result** | Input remains `Error` after each press. No new expression started |
| **Priority** | P0 |

---

## NEG-010 — Equals press during error state

| Field | Value |
|-------|-------|
| **Test ID** | NEG-010 |
| **Title** | Equals blocked during error |
| **Preconditions** | Calculator in error state |
| **Steps** | 1. Press `=` |
| **Expected Result** | Input remains `Error`. No state corruption |
| **Priority** | P1 |

---

## NEG-011 — Delete during error state

| Field | Value |
|-------|-------|
| **Test ID** | NEG-011 |
| **Title** | Backspace resets error to zero |
| **Preconditions** | Calculator in error state |
| **Steps** | 1. Press `⌫` |
| **Expected Result** | Input shows `0`. Error styling and message removed |
| **Priority** | P1 |

---

## NEG-012 — Exceeding digit limit silently ignored

| Field | Value |
|-------|-------|
| **Test ID** | NEG-012 |
| **Title** | 13th digit does not overflow display or corrupt state |
| **Preconditions** | Input has 12 digits entered |
| **Steps** | 1. Press `9` multiple times<br>2. Press `+`<br>3. Press `1`<br>4. Press `=` |
| **Expected Result** | Extra digits ignored. Subsequent calculation still works correctly |
| **Priority** | P1 |

---

## NEG-013 — Division by zero in chained expression

| Field | Value |
|-------|-------|
| **Test ID** | NEG-013 |
| **Title** | Chained operator evaluates to divide-by-zero error |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `1`<br>2. Press `0`<br>3. Press `÷`<br>4. Press `0`<br>5. Press `×` |
| **Expected Result** | Error shown before multiplication can proceed. Operator memory cleared |
| **Priority** | P0 |

---

## NEG-014 — Invalid sequence: operator on empty/error without recovery

| Field | Value |
|-------|-------|
| **Test ID** | NEG-014 |
| **Title** | Error state requires explicit recovery action |
| **Preconditions** | Calculator in error state |
| **Steps** | 1. Press `5` (digit recovery)<br>2. Without further input, press `+` |
| **Expected Result** | After step 1, input shows `5` and error clears. After step 2, expression shows `5 +` |
| **Priority** | P1 |

---

## NEG-015 — Double equals press

| Field | Value |
|-------|-------|
| **Test ID** | NEG-015 |
| **Title** | Repeated equals after completed calculation |
| **Preconditions** | Completed `2 + 2 =` with result `4` |
| **Steps** | 1. Press `=` again |
| **Expected Result** | Input remains `4`. No error. No repeated calculation with stale operator |
| **Priority** | P2 |

---

## NEG-016 — Clear during error is always safe

| Field | Value |
|-------|-------|
| **Test ID** | NEG-016 |
| **Title** | Clear always recovers from any error state |
| **Preconditions** | Calculator in error state from any divide-by-zero path |
| **Steps** | 1. Press `C` |
| **Expected Result** | Full reset to initial state (`0`, no expression, no error) |
| **Priority** | P0 |

---

## NEG-017 — Negative sign alone cannot produce invalid number

| Field | Value |
|-------|-------|
| **Test ID** | NEG-017 |
| **Title** | Lone minus sign without digits is not a valid final operand |
| **Preconditions** | Calculator displays `0` |
| **Steps** | 1. Press `±`<br>2. Press `+`<br>3. Press `5`<br>4. Press `=` |
| **Expected Result** | Calculation completes without crash. Result reflects `-0 + 5` or `0 + 5` per implementation (expected: `5`) |
| **Priority** | P2 |

---

## NEG-018 — Rapid button spam does not break state

| Field | Value |
|-------|-------|
| **Test ID** | NEG-018 |
| **Title** | Rapid consecutive button clicks remain stable |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Rapidly click `+` ten times<br>2. Press `5`<br>3. Press `=` |
| **Expected Result** | No UI freeze or inconsistent display. Result is `5` (0 + 5) or last valid operator chain |
| **Priority** | P2 |

---

## NEG-019 — Zero division after decimal calculation

| Field | Value |
|-------|-------|
| **Test ID** | NEG-019 |
| **Title** | Divide-by-zero error after decimal operands |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `3`<br>2. Press `.`<br>3. Press `5`<br>4. Press `÷`<br>5. Press `0`<br>6. Press `.`<br>7. Press `0`<br>8. Press `0`<br>9. Press `=` |
| **Expected Result** | Error displayed. No partial decimal result shown |
| **Priority** | P0 |

---

## NEG-020 — Preview hidden during error

| Field | Value |
|-------|-------|
| **Test ID** | NEG-020 |
| **Title** | No live preview shown in error state |
| **Preconditions** | Calculator in error state |
| **Steps** | 1. Observe result/preview line |
| **Expected Result** | Preview shows only "Cannot divide by zero" (not a numeric `= ` preview) |
| **Priority** | P1 |

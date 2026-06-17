# Functional Test Cases — Calculator

Validates core calculator behavior: state, arithmetic, and control handlers.

---

## FUNC-001 — Initial display state on load

| Field | Value |
|-------|-------|
| **Test ID** | FUNC-001 |
| **Title** | Calculator loads with default state |
| **Preconditions** | Application is open; calculator component is visible |
| **Steps** | 1. Observe the calculator display on first load |
| **Expected Result** | Main input shows `0`. Expression line is empty. Result/preview line shows blank (non-breaking space). No error styling is applied |
| **Priority** | P0 |

---

## FUNC-002 — Single-digit entry replaces initial zero

| Field | Value |
|-------|-------|
| **Test ID** | FUNC-002 |
| **Title** | Entering a digit replaces the default `0` |
| **Preconditions** | Calculator displays `0` |
| **Steps** | 1. Press `5` |
| **Expected Result** | Input displays `5` (not `05`) |
| **Priority** | P0 |

---

## FUNC-003 — Multi-digit number entry

| Field | Value |
|-------|-------|
| **Test ID** | FUNC-003 |
| **Title** | Multiple digits append to form a number |
| **Preconditions** | Calculator displays `0` |
| **Steps** | 1. Press `1`<br>2. Press `2`<br>3. Press `3` |
| **Expected Result** | Input displays `123` |
| **Priority** | P0 |

---

## FUNC-004 — Addition of two positive integers

| Field | Value |
|-------|-------|
| **Test ID** | FUNC-004 |
| **Title** | Basic addition via equals |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `7`<br>2. Press `+`<br>3. Press `3`<br>4. Press `=` |
| **Expected Result** | Expression shows `7 + 3` during entry. After `=`, input shows `10`. Result line shows `= 10`. Operator memory is cleared |
| **Priority** | P0 |

---

## FUNC-005 — Subtraction of two positive integers

| Field | Value |
|-------|-------|
| **Test ID** | FUNC-005 |
| **Title** | Basic subtraction via equals |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `9`<br>2. Press `−`<br>3. Press `4`<br>4. Press `=` |
| **Expected Result** | Input shows `5`. Result line shows `= 5` |
| **Priority** | P0 |

---

## FUNC-006 — Multiplication of two positive integers

| Field | Value |
|-------|-------|
| **Test ID** | FUNC-006 |
| **Title** | Basic multiplication via equals |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `6`<br>2. Press `×`<br>3. Press `7`<br>4. Press `=` |
| **Expected Result** | Input shows `42`. Result line shows `= 42` |
| **Priority** | P0 |

---

## FUNC-007 — Division with exact quotient

| Field | Value |
|-------|-------|
| **Test ID** | FUNC-007 |
| **Title** | Basic division via equals |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `8`<br>2. Press `÷`<br>3. Press `2`<br>4. Press `=` |
| **Expected Result** | Input shows `4`. Result line shows `= 4` |
| **Priority** | P0 |

---

## FUNC-008 — Division with decimal quotient

| Field | Value |
|-------|-------|
| **Test ID** | FUNC-008 |
| **Title** | Division producing a decimal result |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `5`<br>2. Press `÷`<br>3. Press `2`<br>4. Press `=` |
| **Expected Result** | Input shows `2.5`. Result line shows `= 2.5` |
| **Priority** | P1 |

---

## FUNC-009 — Decimal entry via decimal button

| Field | Value |
|-------|-------|
| **Test ID** | FUNC-009 |
| **Title** | Enter a decimal number using the decimal key |
| **Preconditions** | Calculator displays `0` |
| **Steps** | 1. Press `3`<br>2. Press `.`<br>3. Press `1`<br>4. Press `4` |
| **Expected Result** | Input displays `3.14` |
| **Priority** | P0 |

---

## FUNC-010 — Decimal entry starting with decimal point

| Field | Value |
|-------|-------|
| **Test ID** | FUNC-010 |
| **Title** | Leading decimal appends to current value |
| **Preconditions** | Calculator displays `0` |
| **Steps** | 1. Press `.`<br>2. Press `5` |
| **Expected Result** | Input displays `0.5` |
| **Priority** | P1 |

---

## FUNC-011 — Decimal after operator starts new operand

| Field | Value |
|-------|-------|
| **Test ID** | FUNC-011 |
| **Title** | Decimal key after operator begins `0.` operand |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `2`<br>2. Press `+`<br>3. Press `.`<br>4. Press `3` |
| **Expected Result** | Expression shows `2 + 0.3` (or `2 + .3` in input). Input shows `0.3` |
| **Priority** | P1 |

---

## FUNC-012 — Negative number via sign toggle on non-zero value

| Field | Value |
|-------|-------|
| **Test ID** | FUNC-012 |
| **Title** | Toggle sign on entered number |
| **Preconditions** | Calculator displays `0` |
| **Steps** | 1. Press `5`<br>2. Press `±` |
| **Expected Result** | Input displays `-5` |
| **Priority** | P0 |

---

## FUNC-013 — Sign toggle reverses negative to positive

| Field | Value |
|-------|-------|
| **Test ID** | FUNC-013 |
| **Title** | Second sign toggle removes negative sign |
| **Preconditions** | Input displays `-5` |
| **Steps** | 1. Press `±` |
| **Expected Result** | Input displays `5` |
| **Priority** | P1 |

---

## FUNC-014 — Sign toggle on zero shows negative zero placeholder

| Field | Value |
|-------|-------|
| **Test ID** | FUNC-014 |
| **Title** | Toggle sign on `0` prepares negative entry |
| **Preconditions** | Calculator displays `0` |
| **Steps** | 1. Press `±`<br>2. Press `7` |
| **Expected Result** | After `±`, input shows `-0`. After `7`, input shows `-7` |
| **Priority** | P1 |

---

## FUNC-015 — Arithmetic with negative operands

| Field | Value |
|-------|-------|
| **Test ID** | FUNC-015 |
| **Title** | Subtraction involving a negative second operand |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `1`<br>2. Press `0`<br>3. Press `−`<br>4. Press `±`<br>5. Press `3`<br>6. Press `=` |
| **Expected Result** | Input shows `13` (10 − (−3) = 13) |
| **Priority** | P1 |

---

## FUNC-016 — Clear resets all calculator state

| Field | Value |
|-------|-------|
| **Test ID** | FUNC-016 |
| **Title** | Clear (`C`) restores initial state |
| **Preconditions** | User has entered `5 + 3` (operator selected, second operand not yet evaluated) |
| **Steps** | 1. Press `C` |
| **Expected Result** | Input shows `0`. Expression is empty. Result/preview line is blank. Operator memory is cleared |
| **Priority** | P0 |

---

## FUNC-017 — Delete removes last digit

| Field | Value |
|-------|-------|
| **Test ID** | FUNC-017 |
| **Title** | Backspace deletes trailing digit |
| **Preconditions** | Input displays `123` |
| **Steps** | 1. Press `⌫` |
| **Expected Result** | Input displays `12` |
| **Priority** | P0 |

---

## FUNC-018 — Delete on single-digit input resets to zero

| Field | Value |
|-------|-------|
| **Test ID** | FUNC-018 |
| **Title** | Delete last digit of single-digit number returns to `0` |
| **Preconditions** | Input displays `7` |
| **Steps** | 1. Press `⌫` |
| **Expected Result** | Input displays `0` |
| **Priority** | P1 |

---

## FUNC-019 — Delete on negative single-digit number resets to zero

| Field | Value |
|-------|-------|
| **Test ID** | FUNC-019 |
| **Title** | Delete on `-N` where N is one digit resets to `0` |
| **Preconditions** | Input displays `-7` |
| **Steps** | 1. Press `⌫` |
| **Expected Result** | Input displays `0` |
| **Priority** | P1 |

---

## FUNC-020 — Delete while waiting for operand resets input

| Field | Value |
|-------|-------|
| **Test ID** | FUNC-020 |
| **Title** | Delete after operator selection resets operand entry |
| **Preconditions** | User pressed `8 +` (waiting for second operand) |
| **Steps** | 1. Press `⌫` |
| **Expected Result** | Input shows `0`. Expression still shows `8 +` |
| **Priority** | P1 |

---

## FUNC-021 — Chained operations with intermediate evaluation

| Field | Value |
|-------|-------|
| **Test ID** | FUNC-021 |
| **Title** | Pressing a new operator evaluates pending expression |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `2`<br>2. Press `+`<br>3. Press `3`<br>4. Press `×`<br>5. Press `4`<br>6. Press `=` |
| **Expected Result** | After step 4, input shows `5` (2+3). After `=`, input shows `20` (5×4) |
| **Priority** | P0 |

---

## FUNC-022 — Replace operator before entering second operand

| Field | Value |
|-------|-------|
| **Test ID** | FUNC-022 |
| **Title** | Consecutive operators replace the pending operator |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `9`<br>2. Press `+`<br>3. Press `−`<br>4. Press `1`<br>5. Press `=` |
| **Expected Result** | Expression shows `9 −` after step 3. Final result is `8` (9 − 1) |
| **Priority** | P0 |

---

## FUNC-023 — Live preview result before equals

| Field | Value |
|-------|-------|
| **Test ID** | FUNC-023 |
| **Title** | Preview result displays while second operand is entered |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `1`<br>2. Press `0`<br>3. Press `+`<br>4. Press `5` |
| **Expected Result** | Expression shows `10 + 5`. Result/preview line shows `= 15` before pressing `=` |
| **Priority** | P1 |

---

## FUNC-024 — Equals with no operator does nothing

| Field | Value |
|-------|-------|
| **Test ID** | FUNC-024 |
| **Title** | Equals without active operator is ignored |
| **Preconditions** | Input displays `42`; no operator selected |
| **Steps** | 1. Press `=` |
| **Expected Result** | Input remains `42`. No erroneous result line change |
| **Priority** | P2 |

---

## FUNC-025 — Continue calculation from result

| Field | Value |
|-------|-------|
| **Test ID** | FUNC-025 |
| **Title** | Operator after equals uses result as first operand |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `4`<br>2. Press `+`<br>3. Press `2`<br>4. Press `=`<br>5. Press `×`<br>6. Press `3`<br>7. Press `=` |
| **Expected Result** | After first `=`, input is `6`. After second `=`, input is `18` |
| **Priority** | P1 |

---

## FUNC-026 — Expression display shows left operand and operator

| Field | Value |
|-------|-------|
| **Test ID** | FUNC-026 |
| **Title** | Expression line reflects operator memory |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `1`<br>2. Press `2`<br>3. Press `÷`<br>4. Press `4` |
| **Expected Result** | After operator: expression shows `12 ÷`. After second operand: expression shows `12 ÷ 4` |
| **Priority** | P1 |

---

## FUNC-027 — Digit entry after error starts fresh number

| Field | Value |
|-------|-------|
| **Test ID** | FUNC-027 |
| **Title** | Entering digit after division-by-zero error clears error |
| **Preconditions** | Calculator shows `Error` / "Cannot divide by zero" (from `5 ÷ 0 =`) |
| **Steps** | 1. Press `3` |
| **Expected Result** | Input shows `3`. Error styling and message are removed |
| **Priority** | P0 |

---

## FUNC-028 — Decimal after error starts fresh decimal entry

| Field | Value |
|-------|-------|
| **Test ID** | FUNC-028 |
| **Title** | Decimal key after error resets to `0.` |
| **Preconditions** | Calculator shows error state |
| **Steps** | 1. Press `.` |
| **Expected Result** | Input shows `0.`. Error state is cleared |
| **Priority** | P1 |

---

## FUNC-029 — Clear from error state

| Field | Value |
|-------|-------|
| **Test ID** | FUNC-029 |
| **Title** | Clear recovers from error display |
| **Preconditions** | Calculator shows error state |
| **Steps** | 1. Press `C` |
| **Expected Result** | Input shows `0`. Error message and styling removed |
| **Priority** | P0 |

---

## FUNC-030 — All four operators available on keypad

| Field | Value |
|-------|-------|
| **Test ID** | FUNC-030 |
| **Title** | Keypad exposes +, −, ×, ÷ operator buttons |
| **Preconditions** | Calculator is visible |
| **Steps** | 1. Verify operator buttons are present and labeled `+`, `−`, `×`, `÷` |
| **Expected Result** | All four operators are visible and clickable |
| **Priority** | P0 |

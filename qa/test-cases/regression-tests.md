# Regression Test Cases — Calculator

High-risk flows that must remain stable after changes to state management, handlers, or display logic.

---

## REG-001 — Chained addition does not lose precision

| Field | Value |
|-------|-------|
| **Test ID** | REG-001 |
| **Title** | Repeated chained operations preserve correct totals |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `1`<br>2. Press `+`<br>3. Press `2`<br>4. Press `+`<br>5. Press `3`<br>6. Press `+`<br>7. Press `4`<br>8. Press `=` |
| **Expected Result** | Final input shows `10`. No intermediate rounding errors displayed |
| **Priority** | P0 |

---

## REG-002 — Operator replacement does not evaluate prematurely

| Field | Value |
|-------|-------|
| **Test ID** | REG-002 |
| **Title** | Changing operator before second operand does not compute |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `5`<br>2. Press `+`<br>3. Press `×`<br>4. Observe input before entering second operand |
| **Expected Result** | Input still shows `5` (not `5` evaluated). Expression shows `5 ×` |
| **Priority** | P0 |

---

## REG-003 — Chained operator with completed operand evaluates correctly

| Field | Value |
|-------|-------|
| **Test ID** | REG-003 |
| **Title** | Operator after full expression evaluates pending operation |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `1`<br>2. Press `0`<br>3. Press `−`<br>4. Press `3`<br>5. Press `+`<br>6. Observe input |
| **Expected Result** | Input shows `7` (10−3). Expression shows `7 +` |
| **Priority** | P0 |

---

## REG-004 — Division by zero does not corrupt subsequent valid math

| Field | Value |
|-------|-------|
| **Test ID** | REG-004 |
| **Title** | Valid calculation works after division-by-zero error |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `1`<br>2. Press `÷`<br>3. Press `0`<br>4. Press `=`<br>5. Press `C`<br>6. Press `8`<br>7. Press `÷`<br>8. Press `2`<br>9. Press `=` |
| **Expected Result** | Error shown at step 4. After clear and new calculation, result is `4` |
| **Priority** | P0 |

---

## REG-005 — Preview result clears when waiting for operand

| Field | Value |
|-------|-------|
| **Test ID** | REG-005 |
| **Title** | Preview hidden immediately after operator selection |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `6`<br>2. Press `+`<br>3. Observe result/preview line |
| **Expected Result** | Preview line is blank (no `= 6` or stale preview) |
| **Priority** | P1 |

---

## REG-006 — Result line after equals matches input

| Field | Value |
|-------|-------|
| **Test ID** | REG-006 |
| **Title** | Committed result displayed consistently in input and result line |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `3`<br>2. Press `×`<br>3. Press `3`<br>4. Press `=` |
| **Expected Result** | Input shows `9`. Result line shows `= 9` |
| **Priority** | P1 |

---

## REG-007 — Delete does not clear operator memory

| Field | Value |
|-------|-------|
| **Test ID** | REG-007 |
| **Title** | Backspace preserves pending operation context |
| **Preconditions** | Expression shows `15 +`; input shows `0` (after operator) |
| **Steps** | 1. Press `4`<br>2. Press `⌫`<br>3. Press `⌫` |
| **Expected Result** | Expression still shows `15 +`. Input returns to `0` after full delete |
| **Priority** | P1 |

---

## REG-008 — Sign toggle does not alter operator memory

| Field | Value |
|-------|-------|
| **Test ID** | REG-008 |
| **Title** | ± only affects current input, not stored left operand |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `1`<br>2. Press `0`<br>3. Press `+`<br>4. Press `±`<br>5. Press `2`<br>6. Press `=` |
| **Expected Result** | Result is `8` (10 + (−2)), not `12` |
| **Priority** | P1 |

---

## REG-009 — Multiple decimal presses do not break state

| Field | Value |
|-------|-------|
| **Test ID** | REG-009 |
| **Title** | Repeated decimal key does not corrupt input |
| **Preconditions** | Input displays `1.5` |
| **Steps** | 1. Press `.` repeatedly (3+ times) |
| **Expected Result** | Input remains `1.5`. No crash or malformed display |
| **Priority** | P1 |

---

## REG-010 — Equals clears operator memory for next expression

| Field | Value |
|-------|-------|
| **Test ID** | REG-010 |
| **Title** | After equals, expression line clears when no new operator pressed |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `2`<br>2. Press `+`<br>3. Press `2`<br>4. Press `=`<br>5. Observe expression line |
| **Expected Result** | Expression line is empty. Input shows `4` |
| **Priority** | P1 |

---

## REG-011 — Error state blocks operator input

| Field | Value |
|-------|-------|
| **Test ID** | REG-011 |
| **Title** | Operators ignored while error is displayed |
| **Preconditions** | Calculator in error state (`5 ÷ 0 =`) |
| **Steps** | 1. Press `+`<br>2. Press `×` |
| **Expected Result** | Input remains `Error`. Error message persists |
| **Priority** | P0 |

---

## REG-012 — Error state blocks equals

| Field | Value |
|-------|-------|
| **Test ID** | REG-012 |
| **Title** | Equals ignored while error is displayed |
| **Preconditions** | Calculator in error state |
| **Steps** | 1. Press `=` |
| **Expected Result** | Input remains `Error`. No state change |
| **Priority** | P1 |

---

## REG-013 — Sign toggle blocked during error

| Field | Value |
|-------|-------|
| **Test ID** | REG-013 |
| **Title** | ± does not modify error display |
| **Preconditions** | Calculator in error state |
| **Steps** | 1. Press `±` |
| **Expected Result** | Input remains `Error` |
| **Priority** | P2 |

---

## REG-014 — Zero button after result starts new operand correctly

| Field | Value |
|-------|-------|
| **Test ID** | REG-014 |
| **Title** | Pressing `0` after equals replaces result for new entry |
| **Preconditions** | Result `12` shown after `6 + 6 =` |
| **Steps** | 1. Press `0`<br>2. Press `5` |
| **Expected Result** | After `0`, input shows `0`. After `5`, input shows `5` (not `05` or `125`) |
| **Priority** | P1 |

---

## REG-015 — Subtraction with result zero

| Field | Value |
|-------|-------|
| **Test ID** | REG-015 |
| **Title** | Identical operands subtract to zero |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `7`<br>2. Press `−`<br>3. Press `7`<br>4. Press `=` |
| **Expected Result** | Input shows `0`. Result line shows `= 0` |
| **Priority** | P1 |

---

## REG-016 — Multiplication by zero

| Field | Value |
|-------|-------|
| **Test ID** | REG-016 |
| **Title** | Multiplying any value by zero yields zero |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `9`<br>2. Press `9`<br>3. Press `×`<br>4. Press `0`<br>5. Press `=` |
| **Expected Result** | Input shows `0`. No error displayed |
| **Priority** | P1 |

---

## REG-017 — Negative result display

| Field | Value |
|-------|-------|
| **Test ID** | REG-017 |
| **Title** | Negative results render with leading minus |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `3`<br>2. Press `−`<br>3. Press `1`<br>4. Press `0`<br>5. Press `=` |
| **Expected Result** | Input shows `-7`. Result line shows `= -7` |
| **Priority** | P1 |

---

## REG-018 — Rapid clear during mid-expression

| Field | Value |
|-------|-------|
| **Test ID** | REG-018 |
| **Title** | Clear mid-entry fully aborts expression |
| **Preconditions** | User entered `99 × 8` without equals |
| **Steps** | 1. Press `C` |
| **Expected Result** | All state reset: input `0`, empty expression, no preview |
| **Priority** | P0 |

---

## REG-019 — Division by zero via chained operator

| Field | Value |
|-------|-------|
| **Test ID** | REG-019 |
| **Title** | Division by zero during chained evaluation shows error |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `5`<br>2. Press `÷`<br>3. Press `0`<br>4. Press `+`<br>5. Observe display |
| **Expected Result** | At step 4, chained evaluation of `5 ÷ 0` triggers error: input shows `Error`, result area shows "Cannot divide by zero". Operator memory is cleared |
| **Priority** | P0 |

---

## REG-020 — Display formatting after long calculation chain

| Field | Value |
|-------|-------|
| **Test ID** | REG-020 |
| **Title** | UI remains stable after 10+ button presses |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Perform `1+2+3+4+5+6+7+8+9=` via chained operators |
| **Expected Result** | Final result `45` displayed correctly. No layout break or missing digits |
| **Priority** | P2 |

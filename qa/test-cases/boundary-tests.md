# Boundary Test Cases — Calculator

Validates behavior at limits, edge values, precision boundaries, and transitional states.

---

## BND-001 — Maximum digit length (12 digits)

| Field | Value |
|-------|-------|
| **Test ID** | BND-001 |
| **Title** | Input stops accepting digits at 12-digit limit |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Enter `123456789012` (12 digits)<br>2. Press `9` (13th digit attempt) |
| **Expected Result** | Input remains `123456789012`. Additional digit is ignored |
| **Priority** | P1 |

---

## BND-002 — Digit limit excludes sign and decimal from count

| Field | Value |
|-------|-------|
| **Test ID** | BND-002 |
| **Title** | 12-digit limit applies to numeric digits only |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `±`<br>2. Enter `12345678901` (11 digits after minus)<br>3. Press `.`<br>4. Press `2` |
| **Expected Result** | Input shows `-12345678901.2` (12 numeric digits: 11 before decimal + 1 after). Further digits beyond limit are rejected |
| **Priority** | P2 |

---

## BND-003 — Display switches to scientific notation beyond 14 characters

| Field | Value |
|-------|-------|
| **Test ID** | BND-003 |
| **Title** | Very long numeric results use exponential format |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Enter a calculation producing a result string longer than 14 characters (e.g., large multiplication: `999999999 × 999999999` then `=`) |
| **Expected Result** | Result is displayed in scientific/exponential notation (e.g., `9.999999e+17` format with 6 decimal places in mantissa) |
| **Priority** | P2 |

---

## BND-004 — Addition with zero

| Field | Value |
|-------|-------|
| **Test ID** | BND-004 |
| **Title** | Adding zero does not change value |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `4`<br>2. Press `2`<br>3. Press `+`<br>4. Press `0`<br>5. Press `=` |
| **Expected Result** | Input shows `42` |
| **Priority** | P2 |

---

## BND-005 — Subtraction resulting in zero

| Field | Value |
|-------|-------|
| **Test ID** | BND-005 |
| **Title** | Equal operands produce exact zero |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `3`<br>2. Press `.`<br>3. Press `5`<br>4. Press `−`<br>5. Press `3`<br>6. Press `.`<br>7. Press `5`<br>8. Press `=` |
| **Expected Result** | Input shows `0` |
| **Priority** | P1 |

---

## BND-006 — Multiplication by one

| Field | Value |
|-------|-------|
| **Test ID** | BND-006 |
| **Title** | Multiplying by one returns same value |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `8`<br>2. Press `7`<br>3. Press `×`<br>4. Press `1`<br>5. Press `=` |
| **Expected Result** | Input shows `87` |
| **Priority** | P2 |

---

## BND-007 — Division by one

| Field | Value |
|-------|-------|
| **Test ID** | BND-007 |
| **Title** | Dividing by one returns same value |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `8`<br>2. Press `7`<br>3. Press `÷`<br>4. Press `1`<br>5. Press `=` |
| **Expected Result** | Input shows `87` |
| **Priority** | P2 |

---

## BND-008 — Division of zero by non-zero

| Field | Value |
|-------|-------|
| **Test ID** | BND-008 |
| **Title** | Zero divided by any non-zero number equals zero |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `0`<br>2. Press `÷`<br>3. Press `5`<br>4. Press `=` |
| **Expected Result** | Input shows `0`. No error displayed |
| **Priority** | P1 |

---

## BND-009 — Negative zero entry transitions to negative number

| Field | Value |
|-------|-------|
| **Test ID** | BND-009 |
| **Title** | `-0` followed by digit becomes valid negative integer |
| **Preconditions** | Calculator displays `0` |
| **Steps** | 1. Press `±`<br>2. Press `0`<br>3. Press `1` |
| **Expected Result** | After step 2, input may show `-0` or `0`. After step 3, input shows `-1` or `-01` resolved to `-1` |
| **Priority** | P2 |

---

## BND-010 — Smallest meaningful decimal

| Field | Value |
|-------|-------|
| **Test ID** | BND-010 |
| **Title** | Very small decimal values are accepted and computed |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `0`<br>2. Press `.`<br>3. Press `0`<br>4. Press `0`<br>5. Press `1`<br>6. Press `+`<br>7. Press `0`<br>8. Press `.`<br>9. Press `0`<br>10. Press `0`<br>11. Press `2`<br>12. Press `=` |
| **Expected Result** | Input shows `0.0003` (or rounded equivalent per floating-point formatting) |
| **Priority** | P2 |

---

## BND-011 — Floating-point rounding display

| Field | Value |
|-------|-------|
| **Test ID** | BND-011 |
| **Title** | Results are rounded for display consistency |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `0`<br>2. Press `.`<br>3. Press `1`<br>4. Press `+`<br>5. Press `0`<br>6. Press `.`<br>7. Press `2`<br>8. Press `=` |
| **Expected Result** | Input shows `0.3` without excessive trailing digits (e.g., not `0.30000000000000004`) |
| **Priority** | P1 |

---

## BND-012 — Single decimal point only at end of number

| Field | Value |
|-------|-------|
| **Test ID** | BND-012 |
| **Title** | Trailing decimal without following digits is valid |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `5`<br>2. Press `.`<br>3. Press `+`<br>4. Press `2`<br>5. Press `=` |
| **Expected Result** | `5.` is treated as `5` for calculation. Result shows `7` |
| **Priority** | P2 |

---

## BND-013 — Large operand multiplication

| Field | Value |
|-------|-------|
| **Test ID** | BND-013 |
| **Title** | Multiplication of large numbers within digit limits |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Enter `99999`<br>2. Press `×`<br>3. Enter `99999`<br>4. Press `=` |
| **Expected Result** | Result displays `9999800001` or appropriate formatted/scientific representation |
| **Priority** | P2 |

---

## BND-014 — Delete at minimum input length boundary

| Field | Value |
|-------|-------|
| **Test ID** | BND-014 |
| **Title** | Delete on two-character negative number removes one digit |
| **Preconditions** | Input displays `-12` |
| **Steps** | 1. Press `⌫` |
| **Expected Result** | Input displays `-1` |
| **Priority** | P2 |

---

## BND-015 — Delete from `-1` resets to zero

| Field | Value |
|-------|-------|
| **Test ID** | BND-015 |
| **Title** | Delete at minimum negative length boundary |
| **Preconditions** | Input displays `-1` |
| **Steps** | 1. Press `⌫` |
| **Expected Result** | Input displays `0` |
| **Priority** | P2 |

---

## BND-016 — Equals with zero as second operand

| Field | Value |
|-------|-------|
| **Test ID** | BND-016 |
| **Title** | Operations with explicit zero operand |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `1`<br>2. Press `5`<br>3. Press `÷`<br>4. Press `0`<br>5. Press `=` |
| **Expected Result** | Error displayed: input `Error`, message "Cannot divide by zero" |
| **Priority** | P0 |

---

## BND-017 — Negative dividend division

| Field | Value |
|-------|-------|
| **Test ID** | BND-017 |
| **Title** | Division with negative numerator |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `±`<br>2. Press `8`<br>3. Press `÷`<br>4. Press `2`<br>5. Press `=` |
| **Expected Result** | Input shows `-4` |
| **Priority** | P1 |

---

## BND-018 — Negative divisor division

| Field | Value |
|-------|-------|
| **Test ID** | BND-018 |
| **Title** | Division with negative denominator |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `8`<br>2. Press `÷`<br>3. Press `±`<br>4. Press `2`<br>5. Press `=` |
| **Expected Result** | Input shows `-4` |
| **Priority** | P1 |

---

## BND-019 — Both operands negative multiplication

| Field | Value |
|-------|-------|
| **Test ID** | BND-019 |
| **Title** | Negative × negative yields positive |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `±`<br>2. Press `3`<br>3. Press `×`<br>4. Press `±`<br>5. Press `4`<br>6. Press `=` |
| **Expected Result** | Input shows `12` |
| **Priority** | P1 |

---

## BND-020 — Immediate operator after clear

| Field | Value |
|-------|-------|
| **Test ID** | BND-020 |
| **Title** | Operator on cleared state uses zero as first operand |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `C`<br>2. Press `+`<br>3. Press `5`<br>4. Press `=` |
| **Expected Result** | Result shows `5` (0 + 5) |
| **Priority** | P2 |

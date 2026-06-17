# UI/UX Test Cases — Calculator

Display layout, visual feedback, accessibility, responsiveness, and user experience validation.

---

## UIUX-001 — Calculator section has accessible label

| Field | Value |
|-------|-------|
| **Test ID** | UIUX-001 |
| **Title** | Main calculator region is labeled for assistive technology |
| **Preconditions** | Application loaded; accessibility inspector or screen reader available |
| **Steps** | 1. Inspect the calculator container element |
| **Expected Result** | Root section has `aria-label="Calculator"` |
| **Priority** | P1 |

---

## UIUX-002 — Display region uses live region for updates

| Field | Value |
|-------|-------|
| **Test ID** | UIUX-002 |
| **Title** | Display announces changes to assistive technology |
| **Preconditions** | Application loaded |
| **Steps** | 1. Inspect display container<br>2. Press digits and observe aria-live behavior |
| **Expected Result** | Display container has `aria-live="polite"`. Screen reader announces input changes without interrupting user |
| **Priority** | P1 |

---

## UIUX-003 — Current input has descriptive aria-label

| Field | Value |
|-------|-------|
| **Test ID** | UIUX-003 |
| **Title** | Input output labeled for normal and error states |
| **Preconditions** | Application loaded |
| **Steps** | 1. Observe input element in default state<br>2. Trigger error state and re-inspect |
| **Expected Result** | Normal state: `aria-label="Current input"`. Error state: `aria-label="Error"` |
| **Priority** | P1 |

---

## UIUX-004 — Error state visual styling on input

| Field | Value |
|-------|-------|
| **Test ID** | UIUX-004 |
| **Title** | Error input displayed in distinct red color |
| **Preconditions** | Calculator in error state |
| **Steps** | 1. Trigger division by zero<br>2. Observe main input text color |
| **Expected Result** | Input text uses error color (`#f87171` / red tone). `inputError` class applied |
| **Priority** | P0 |

---

## UIUX-005 — Error message in result area

| Field | Value |
|-------|-------|
| **Test ID** | UIUX-005 |
| **Title** | User-friendly divide-by-zero message shown |
| **Preconditions** | Calculator in error state |
| **Steps** | 1. Perform `1 ÷ 0 =`<br>2. Read result/preview line |
| **Expected Result** | Result area shows "Cannot divide by zero" (not raw `NaN` or blank). Error styling applied |
| **Priority** | P0 |

---

## UIUX-006 — Expression line visibility during calculation

| Field | Value |
|-------|-------|
| **Test ID** | UIUX-006 |
| **Title** | Expression row shows in-progress formula |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Press `1`<br>2. Press `2`<br>3. Press `+`<br>4. Press `3` |
| **Expected Result** | Top line shows `12 + 3` in muted gray (`#94a3b8`). Right-aligned |
| **Priority** | P1 |

---

## UIUX-007 — Preview result styling

| Field | Value |
|-------|-------|
| **Test ID** | UIUX-007 |
| **Title** | Live preview uses distinct accent color |
| **Preconditions** | Expression `5 + 3` in progress (before equals) |
| **Steps** | 1. Observe result/preview line |
| **Expected Result** | Preview shows `= 8` in accent blue (`#38bdf8`). Distinct from expression and main input |
| **Priority** | P2 |

---

## UIUX-008 — Keypad 4-column grid layout

| Field | Value |
|-------|-------|
| **Test ID** | UIUX-008 |
| **Title** | Buttons arranged in standard calculator grid |
| **Preconditions** | Calculator visible on desktop viewport (≥768px) |
| **Steps** | 1. Verify button layout: row1 `C ⌫ ± ÷`, row2 `7 8 9 ×`, etc. |
| **Expected Result** | 4-column grid. `0` spans 2 columns. `=` spans 2 columns |
| **Priority** | P1 |

---

## UIUX-009 — Button type prevents form submission

| Field | Value |
|-------|-------|
| **Test ID** | UIUX-009 |
| **Title** | All keypad buttons use `type="button"` |
| **Preconditions** | Application loaded |
| **Steps** | 1. Inspect any calculator button element |
| **Expected Result** | `type="button"` is set (prevents accidental page reload if embedded in a form) |
| **Priority** | P2 |

---

## UIUX-010 — Button active press feedback

| Field | Value |
|-------|-------|
| **Test ID** | UIUX-010 |
| **Title** | Buttons scale slightly on press |
| **Preconditions** | Calculator visible |
| **Steps** | 1. Press and hold any keypad button<br>2. Observe visual feedback |
| **Expected Result** | Button scales to ~97% (`transform: scale(0.97)`) while active |
| **Priority** | P3 |

---

## UIUX-011 — Digit button hover state

| Field | Value |
|-------|-------|
| **Test ID** | UIUX-011 |
| **Title** | Digit buttons lighten on hover (desktop) |
| **Preconditions** | Desktop viewport with mouse |
| **Steps** | 1. Hover over digit button `5` |
| **Expected Result** | Background lightens from `#334155` to `#475569` |
| **Priority** | P3 |

---

## UIUX-012 — Operator button color distinction

| Field | Value |
|-------|-------|
| **Test ID** | UIUX-012 |
| **Title** | Operator buttons visually distinct from digits |
| **Preconditions** | Calculator visible |
| **Steps** | 1. Compare `+` button color to digit `5` button |
| **Expected Result** | Operators use amber/orange background (`#f59e0b`). Digits use slate gray |
| **Priority** | P2 |

---

## UIUX-013 — Equals button prominence

| Field | Value |
|-------|-------|
| **Test ID** | UIUX-013 |
| **Title** | Equals button uses primary blue styling |
| **Preconditions** | Calculator visible |
| **Steps** | 1. Observe `=` button color and width |
| **Expected Result** | Blue background (`#2563eb`), spans two columns, visually prominent |
| **Priority** | P2 |

---

## UIUX-014 — Function keys (C, ⌫, ±) styling

| Field | Value |
|-------|-------|
| **Test ID** | UIUX-014 |
| **Title** | Utility buttons use function key style |
| **Preconditions** | Calculator visible |
| **Steps** | 1. Observe `C`, `⌫`, and `±` buttons |
| **Expected Result** | Gray function style (`#64748b` background), distinct from digits and operators |
| **Priority** | P3 |

---

## UIUX-015 — Display text right-aligned

| Field | Value |
|-------|-------|
| **Test ID** | UIUX-015 |
| **Title** | All display lines align to the right |
| **Preconditions** | Calculator visible with active expression |
| **Steps** | 1. Enter `12345 + 67`<br>2. Observe alignment of expression, input, and result lines |
| **Expected Result** | All three display rows are right-aligned |
| **Priority** | P2 |

---

## UIUX-016 — Long number ellipsis overflow

| Field | Value |
|-------|-------|
| **Test ID** | UIUX-016 |
| **Title** | Long values truncate with ellipsis instead of breaking layout |
| **Preconditions** | Input approaching or at digit/display width limit |
| **Steps** | 1. Enter maximum-length number<br>2. Observe display container |
| **Expected Result** | Text uses `text-overflow: ellipsis` and `overflow: hidden`. Calculator width does not expand or break |
| **Priority** | P1 |

---

## UIUX-017 — Mobile responsive layout (≤480px)

| Field | Value |
|-------|-------|
| **Test ID** | UIUX-017 |
| **Title** | Calculator adapts to small mobile screens |
| **Preconditions** | Viewport width ≤ 480px |
| **Steps** | 1. Load application on mobile or resize browser<br>2. Verify calculator and keypad usability |
| **Expected Result** | Reduced padding/gaps. Buttons min-height ~2.85rem. All buttons remain tappable (≥44px touch target). No horizontal scroll |
| **Priority** | P1 |

---

## UIUX-018 — Desktop layout (≥768px)

| Field | Value |
|-------|-------|
| **Test ID** | UIUX-018 |
| **Title** | Calculator uses expanded layout on larger screens |
| **Preconditions** | Viewport width ≥ 768px |
| **Steps** | 1. Load application on desktop viewport |
| **Expected Result** | Calculator width ~24rem. Buttons min-height ~3.5rem. Comfortable spacing |
| **Priority** | P2 |

---

## UIUX-019 — App title displayed

| Field | Value |
|-------|-------|
| **Test ID** | UIUX-019 |
| **Title** | Page heading identifies the application |
| **Preconditions** | Application loaded |
| **Steps** | 1. Observe page header |
| **Expected Result** | `<h1>` displays "Calculator" above the calculator component |
| **Priority** | P2 |

---

## UIUX-020 — Calculator card visual design

| Field | Value |
|-------|-------|
| **Test ID** | UIUX-020 |
| **Title** | Calculator has contained card appearance |
| **Preconditions** | Application loaded |
| **Steps** | 1. Observe calculator container |
| **Expected Result** | Rounded corners, gradient dark background, box shadow. Max width capped (~22–24rem) |
| **Priority** | P3 |

---

## UIUX-021 — Empty result line placeholder

| Field | Value |
|-------|-------|
| **Test ID** | UIUX-021 |
| **Title** | Result row preserves height when empty |
| **Preconditions** | Calculator in initial state |
| **Steps** | 1. Observe result/preview line area |
| **Expected Result** | Line maintains min-height (non-breaking space placeholder). Display does not collapse or jump |
| **Priority** | P2 |

---

## UIUX-022 — State transition does not cause layout shift

| Field | Value |
|-------|-------|
| **Test ID** | UIUX-022 |
| **Title** | Display height stable across state changes |
| **Preconditions** | Calculator reset to `0` |
| **Steps** | 1. Enter long expression with preview<br>2. Press `=`<br>3. Press `C` |
| **Expected Result** | Display `min-height` prevents vertical jumping between empty, preview, result, and error states |
| **Priority** | P2 |

---

## UIUX-023 — Operator symbols match display conventions

| Field | Value |
|-------|-------|
| **Test ID** | UIUX-023 |
| **Title** | Operators use standard mathematical symbols |
| **Preconditions** | Calculator visible |
| **Steps** | 1. Compare button labels and expression display symbols |
| **Expected Result** | Subtraction shown as `−` (minus sign), multiplication as `×`, division as `÷`. Consistent on buttons and expression line |
| **Priority** | P1 |

---

## UIUX-024 — Cursor pointer on interactive buttons

| Field | Value |
|-------|-------|
| **Test ID** | UIUX-024 |
| **Title** | All buttons show pointer cursor on hover |
| **Preconditions** | Desktop viewport |
| **Steps** | 1. Hover over each button category (digit, function, operator, equals) |
| **Expected Result** | `cursor: pointer` on all keypad buttons |
| **Priority** | P3 |

---

## UIUX-025 — Interaction response perceived as immediate

| Field | Value |
|-------|-------|
| **Test ID** | UIUX-025 |
| **Title** | UI updates within acceptable latency |
| **Preconditions** | Application running on supported browser |
| **Steps** | 1. Press any digit or operator<br>2. Observe time between click and display update |
| **Expected Result** | Display updates perceptually instant (target: <200ms per NFR). No visible lag or flicker |
| **Priority** | P1 |

---

## UIUX-026 — Color contrast on display text

| Field | Value |
|-------|-------|
| **Test ID** | UIUX-026 |
| **Title** | Display text meets readability contrast |
| **Preconditions** | Application loaded |
| **Steps** | 1. Use contrast checker on main input (`#f8fafc` on dark background) and error text (`#f87171`) |
| **Expected Result** | Text contrast meets WCAG 2.1 AA minimum (4.5:1 for normal text) |
| **Priority** | P1 |

---

## UIUX-027 — Keyboard focus visible on buttons

| Field | Value |
|-------|-------|
| **Test ID** | UIUX-027 |
| **Title** | Tab navigation shows focus indicator on buttons |
| **Preconditions** | Application loaded; keyboard available |
| **Steps** | 1. Press `Tab` repeatedly to move through calculator buttons |
| **Expected Result** | Each button receives visible focus ring or browser default focus indicator. Buttons are reachable in logical order |
| **Priority** | P2 |

---

## UIUX-028 — Error recovery UX flow

| Field | Value |
|-------|-------|
| **Test ID** | UIUX-028 |
| **Title** | User can recover from error without page reload |
| **Preconditions** | Calculator in error state |
| **Steps** | 1. Press `C` OR enter a new digit |
| **Expected Result** | Calculator returns to normal usable state. Error colors and messages fully cleared |
| **Priority** | P0 |

---

## UIUX-029 — Touch target spacing on mobile

| Field | Value |
|-------|-------|
| **Test ID** | UIUX-029 |
| **Title** | Adequate gap between buttons prevents mis-taps |
| **Preconditions** | Mobile viewport ≤480px |
| **Steps** | 1. Tap adjacent buttons (e.g., `5` and `6`) repeatedly |
| **Expected Result** | Gap ≥ 0.5rem between buttons. Mis-tap rate acceptable for normal finger size |
| **Priority** | P2 |

---

## UIUX-030 — Committed result overwrites preview

| Field | Value |
|-------|-------|
| **Test ID** | UIUX-030 |
| **Title** | After equals, preview becomes committed result |
| **Preconditions** | Preview showing `= 15` for `10 + 5` |
| **Steps** | 1. Press `=` |
| **Expected Result** | Main input shows `15`. Result line shows `= 15`. Preview logic replaced by committed result |
| **Priority** | P1 |

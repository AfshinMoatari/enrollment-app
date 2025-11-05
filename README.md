# LIVA Healthcare – Frontend Technical Assessment

This repository contains a small React + TypeScript app where a user can enroll a student into a course, display submissions, and edit them.

## Start

```bash
cd "{your directory}/enrollment-app"
npm install
npm run dev
# tests
npm test
```

## Stack

- React 19 + TypeScript — Framework/language
- Vite — Build tool and dev server
- Jest + React Testing Library — Testing
- Tailwind CSS — Styling
- Yup — Validation

## Structure

```
enrollment-app/
├── src/
│   ├── __tests__/                    # Test files
│   │   ├── App.integration.test.tsx  # Integration tests
│   │   └── components/               # Component unit tests
│   │
│   ├── components/                   # UI Components
│   │   ├── EnrollmentForm.tsx       # Enrollment form
│   │   ├── EnrollmentTable.tsx      # Data display table
│   │   ├── ErrorDisplay.tsx         # Error messages
│   │   ├── Notification.tsx         # Toast notifications
│   │   ├── ConfirmDialog.tsx        # Confirmation modal
│   │   └── ThemeToggle.tsx          # Dark/light mode toggle
│   │
│   ├── hooks/                        # Custom Hooks
│   │   ├── useFormSubmission.ts      # Form submission logic
│   │   └── useTheme.tsx             # Theme management
│   │
│   ├── services/                     # Service Layer
│   │   └── enrollmentService.ts     # API call simulation
│   │
│   ├── utils/                        # Utilities
│   │   ├── enrollmentSchema.ts      # Validation schema
│   │   └── errorHandling.ts         # Error handling
│   │
│   ├── types/                        # Custom Types (domains)
│   │   ├── course.ts
│   │   ├── subject.ts
│   │   ├── enrollment.ts
│   │   └── index.ts
│   │
│   ├── styles/                       # Styling
│   │   ├── base.css
│   │   ├── index.css
│   │   └── utilities.css
│   │
│   ├── App.tsx                       # Root component
│   ├── main.tsx                      # Entry point
│   └── data.ts                       # Seed data
│
```

## Architecture
Chosen architecture: component-based with clear layering (presentation components, business logic in hooks, a small service layer, and typed domain models). This favors simplicity and readability while keeping testing straightforward and future changes low-risk.

Trade-offs: kept state local and simple (no global state library) and used Yup for validation instead of custom code; this reduces complexity now but could require refactoring if the app scales significantly or bundle size becomes sensitive.

Potential next steps: introduce real API integration, add routing if new screens emerge, and centralized state if cross-page coordination requires.

## Testing

### Test Structure
- Integration: `src/__tests__/App.integration.test.tsx`
- Unit (module/components): `src/__tests__/components/*.test.tsx`

### Test Purposes

Integration test:
- Validates the full enrollment flow: fill form, select course and subjects, submit, and verify the new row appears in the table with correct data.
- Ensures the service abstraction is respected by mocking `saveEnrollment` so UI behavior is tested without real I/O.
- Confirms critical interactions: selecting at least three subjects, submit button behavior, and rendering of course and email in the table.

Unit (module) tests:
- EnrollmentForm.test.tsx
  - Renders all required fields and the submit action.
  - Enforces validation rules: prevents submission when fields are empty or fewer than three subjects are selected.
  - Verifies dynamic subject lists change when the course changes.
- EnrollmentTable.test.tsx
  - Renders empty state when there are no items.
  - Displays enrollment rows with correct student name, email, and course.
  - Triggers callbacks for Edit and Delete actions.

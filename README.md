# Habit Tracker PWA

## 1. Project Overview
Habit Tracker is a Progressive Web Application (PWA) built with Next.js App Router, TypeScript, and Tailwind CSS. It allows users to create daily habits, track their completions, and monitor streaks entirely on the client side without the need for a backend database. All data is securely persisted using the browser's `localStorage`.

## 2. Setup Instructions
To set up the project locally, ensure you have Node.js installed (v18+ recommended).
1. Clone the repository or extract the source code.
2. Navigate to the project directory:
   ```bash
   cd habit_tracker_PWA_3
   ```
3. Install the dependencies using npm:
   ```bash
   npm install
   ```

## 3. How to Run the App
To run the application in a local development environment:
1. Start the development server:
   ```bash
   npm run dev
   ```
2. Open [http://localhost:3000](http://localhost:3000) in your web browser.

To build and start the production version:
1. Build the app:
   ```bash
   npm run build
   ```
2. Start the built app:
   ```bash
   npm run start
   ```

## 4. How to Run the Tests
The project features a comprehensive test suite covering unit logic, React components, and end-to-end user flows.

- **Unit Tests** (with coverage):
  ```bash
  npm run test:unit
  ```
- **Integration Tests**:
  ```bash
  npm run test:integration
  ```
- **End-to-End Tests**:
  ```bash
  npm run test:e2e
  ```
- **Run all tests sequentially**:
  ```bash
  npm run test
  ```

## 5. Local Persistence Structure
All application state is stored locally on the user's device using `localStorage`.

- `habit-tracker-users`: A JSON array of `User` objects. Contains user authentication records (`id`, `email`, `password`, `createdAt`).
- `habit-tracker-session`: Stores the active session object (`userId`, `email`) if a user is logged in, or `null` otherwise.
- `habit-tracker-habits`: A JSON array of `Habit` objects. Contains all created habits, tied to specific users via `userId`. It stores habit details and an array of `completions` (ISO YYYY-MM-DD date strings).

## 6. PWA Implementation
The app implements PWA capabilities manually to strictly adhere to the requested architecture.
- **Service Worker (`public/sw.js`)**: Installed on first load. It pre-caches the critical app shell (including routes like `/`, `/dashboard`, `/login`, `/signup`) during the `install` phase. During the `fetch` event, it attempts to serve from the network but falls back to the cache, allowing the app to load offline.
- **Manifest (`public/manifest.json`)**: Configures the app metadata, theme color, background color, standalone display mode, and icon paths (`icon-192.png`, `icon-512.png`).
- **Registration**: The Service Worker is explicitly registered on the client-side via the `ServiceWorkerRegister` component embedded in the root `layout.tsx`.

## 7. Trade-offs and Limitations
- **No Cloud Sync**: Because all data is stored exclusively in `localStorage`, data is device-specific. Clearing browser data will permanently delete user accounts and habits.
- **Security**: Passwords are stored in plaintext in `localStorage`. In a real-world production app with a backend, passwords would be hashed (e.g., bcrypt) and sessions would be managed via secure HttpOnly cookies or JWTs.
- **Offline Writes**: The app works fully offline and syncs state to `localStorage`. However, without a background sync API to a server, this is completely local state mutation.

## 8. Test File Map

| Test File | Category | Behaviour Verified |
|-----------|----------|--------------------|
| `tests/unit/slug.test.ts` | Unit | Verifies habit slug generation, spacing collapses, and stripping non-alphanumeric characters. |
| `tests/unit/validators.test.ts` | Unit | Verifies habit name validation (empty states, length limits, valid inputs). |
| `tests/unit/streaks.test.ts` | Unit | Verifies correct calculation of continuous streaks, gap handling, duplicate date ignoring, and empty states. Includes strict trace marker. |
| `tests/unit/habits.test.ts` | Unit | Verifies habit completion toggling logic and ensures the original habit object is never mutated. |
| `tests/integration/auth-flow.test.tsx` | Integration | Verifies the signup and login UI flows, correct session creation, and error message rendering for invalid attempts. |
| `tests/integration/habit-form.test.tsx` | Integration | Verifies the creation, editing, explicit confirmation deletion, and completion toggling of habits directly through the UI components. |
| `tests/e2e/app.spec.ts` | E2E | Verifies end-to-end user journeys (splash redirects, route protection, auth flows, dashboard operations, persistence, and offline shell caching) across actual browser instances. |

# Expense Tracker

A single-page Expense Tracker application built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS v4**. Demonstrates state management, component architecture, controlled forms, and validation — with no backend required.

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI library |
| TypeScript | Type safety |
| Vite 7 | Build tool & dev server |
| Tailwind CSS v4 | Utility-first styling |
| Recharts | Category breakdown chart |
| Context + useReducer | Global state management |
| localStorage | Data persistence |

## Features

### Core
- **Add Expense** — controlled form with title, amount, category (dropdown), date, and description
- **View Expenses** — card-based list with category badges and color coding
- **Edit Expense** — pre-populated form with inline validation
- **Delete Expense** — with confirmation dialog
- **Filter by Category** — dropdown filter for any of the 9 built-in categories
- **Validation** — title required (2–100 chars), positive amount, category required, date required; real-time inline errors on blur/change

### Bonus
- **Dashboard Summary** — total spent, expense count, average, and highest expense
- **Category Breakdown Chart** — interactive donut chart (Recharts) with percentage legend
- **Search** — real-time text search across title and description
- **Sort** — by date, amount, or title (ascending/descending)
- **localStorage Persistence** — data survives page refresh
- **Dark / Light Mode** — toggle with system preference detection
- **Responsive Design** — mobile-first layout with collapsible sidebar
- **Export to CSV** — download all expenses as a `.csv` file
- **Empty State** — friendly placeholder when no expenses exist

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Install & Run

```bash
cd expense-tracker
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Header.tsx            App header with dark mode toggle & CSV export
│   ├── ExpenseForm.tsx       Add/Edit form with validation
│   ├── ExpenseList.tsx       Renders list of expense cards
│   ├── ExpenseItem.tsx       Single expense card with edit/delete
│   ├── ExpenseFilters.tsx    Search, category filter, sort controls
│   ├── ExpenseSummary.tsx    Dashboard stat cards
│   ├── CategoryChart.tsx     Recharts donut chart
│   ├── ConfirmDialog.tsx     Reusable confirmation modal
│   └── EmptyState.tsx        Empty list placeholder
├── context/
│   └── ExpenseContext.tsx     React Context + useReducer + localStorage sync
├── hooks/
│   ├── useLocalStorage.ts    Generic localStorage hook
│   └── useTheme.ts           Dark/light mode with system detection
├── types/
│   └── index.ts              TypeScript interfaces & type unions
├── utils/
│   ├── constants.ts          Category colors & icons
│   ├── csv.ts                CSV export utility
│   └── validation.ts         Form validation logic
├── App.tsx                   Main layout composition
├── main.tsx                  Entry point
└── index.css                 Tailwind directives & custom styles
```

## Architecture Highlights

- **State Management**: `useReducer` inside a React Context provider handles all CRUD operations (`ADD`, `EDIT`, `DELETE`, `SET`). A `useEffect` syncs state to `localStorage` on every change.
- **Controlled Forms**: The `ExpenseForm` component uses controlled inputs with real-time validation on blur and change events. The same form is reused for both adding and editing.
- **Filtering & Sorting**: Derived state computed via `useMemo` in `App.tsx` — filtering and sorting happen on the client from the single source of truth.
- **Component Design**: Small, focused components with clear props interfaces. No prop drilling — context provides global state.

## Categories

Food & Dining, Transportation, Housing, Entertainment, Healthcare, Shopping, Education, Utilities, Other

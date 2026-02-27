# HRMS Lite – Frontend

A lightweight Human Resource Management System (HRMS Lite) web application for managing employee records and daily attendance. Built with React and designed to work with or without a backend. This implementation strictly follows the Full-Stack Coding Assignment – HRMS Lite specification.

## Project overview

HRMS Lite allows an admin to:

- **Employee management**: Add a new employee (Employee ID (unique), Full Name, Email Address, Department), view a list of all employees, delete an employee.
- **Attendance management**: Mark attendance for an employee (Date, Status: Present / Absent), view attendance records for each employee.
- **Dashboard** (bonus): Summary counts and, with local storage, present days per employee.

The UI meets the assignment expectations: clean layout, proper spacing, consistent typography, intuitive navigation, reusable components, and meaningful loading, empty, and error states.

## PDF requirements coverage

| PDF requirement | Implementation |
|-----------------|----------------|
| **Employee: Add** with Employee ID (unique), Full Name, Email Address, Department | `EmployeeForm.jsx`: all four fields; client-side validation (required, valid email); duplicate Employee ID rejected (localStorage in App, API error when using backend). |
| **Employee: View list of all employees** | `EmployeeList.jsx`: table with Employee ID, Full Name, Email Address, Department. |
| **Employee: Delete an employee** | `EmployeeList.jsx`: Delete button; `App.jsx`: `handleDeleteEmployee` (localStorage or API). |
| **Attendance: Mark** with Date, Status (Present / Absent) | `AttendanceForm.jsx`: employee select, date input, status dropdown (Present / Absent). |
| **Attendance: View records for each employee** | `AttendanceRecords.jsx`: select employee, then table of Date and Status. |
| **RESTful APIs** for all functionalities | `api/employees.js`: GET, POST, DELETE. `api/attendance.js`: GET by employeeId, POST. |
| **Server-side validation** (required, email format, duplicate) | Backend responsibility; frontend displays API error messages. Client-side validation in `EmployeeForm` when not using backend. |
| **Error handling**: proper status codes, meaningful messages | API layer returns `{ error }`; forms and list show errors and retry where applicable. |
| **UI: Clean layout, spacing, typography, navigation** | `index.css`, `Layout.jsx`: header, nav (Dashboard, Employees, Attendance), main content. |
| **Reusable components** | `LoadingState`, `EmptyState`, `ErrorMessage`, `Layout`, card/form components. |
| **Loading / Empty / Error states** | Loading: employee list, form submit, attendance fetch. Empty: no employees, no attendance. Error: form submit errors, list load error with retry. |
| **Bonus: Filter attendance by date** | `AttendanceRecords.jsx`: From date, To date, Clear filter. |
| **Bonus: Total present days per employee** | Shown in View Attendance and on Dashboard (when using localStorage). |
| **Bonus: Dashboard summary** | `Dashboard.jsx`: total employees; with localStorage: total present/records and table of present/absent per employee. |

## Tech stack

- **Frontend**: React 19, Vite 7
- **Styling**: CSS (custom properties, no framework)
- **State**: React state and effects; optional backend via REST API
- **Persistence**: Either browser `localStorage` (no backend) or a REST API (see below)

## Running the project locally

### Prerequisites

- Node.js 18+ and npm

### Install and run (no backend – localStorage only)

```bash
npm install
npm run dev
```

Open the URL shown (e.g. `http://localhost:5173`). Data is stored in the browser’s localStorage.

### Using a backend API

1. Create a `.env` file in the project root:

   ```env
   VITE_API_BASE=http://localhost:8000/api
   VITE_USE_BACKEND=true
   ```

2. Ensure your backend exposes these endpoints (per PDF):

   - **Employees**: `GET /api/employees`, `POST /api/employees`, `DELETE /api/employees/:id`
   - **Attendance**: `GET /api/attendance?employeeId=...`, `POST /api/attendance` (body: `{ employeeId, date, status }`)

3. Start the backend, then run the frontend:

   ```bash
   npm run dev
   ```

### Build for production

```bash
npm run build
npm run preview
```

## Assumptions and limitations

- Single admin user; no authentication or roles.
- Leave management, payroll, and other advanced HR features are out of scope.
- When `VITE_USE_BACKEND=true`, the dashboard shows only employee count; full attendance summary (e.g. present days per employee) is available in the Attendance tab. With localStorage, the dashboard also shows attendance summary and present days per employee.
- Employee ID is unique; duplicate Employee ID is rejected (client-side when using localStorage, server-side when using the API).
- Date filter for attendance is applied in the frontend only (backend may return all records for the selected employee).

## Bonus features implemented

- Filter attendance records by date (From / To).
- Display total present days per employee (in View Attendance and on Dashboard when using localStorage).
- Basic dashboard summary (counts and, with localStorage, a table of present/absent days per employee).

## License

MIT.

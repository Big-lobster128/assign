# Self Defence Academy Management System – Attendance Officer (Role 6)

Front-end pages for the Attendance Officer role, built with HTML, CSS and JavaScript.

## Pages
| File | Function |
|---|---|
| `index.html` | Overview – summary cards, class list, recent attendance |
| `manage-attendance.html` | Manage Class Attendance – Add, View, Search, Update (Present / Absent / Late) |
| `attendance-records.html` | Attendance Records – View, Search, Filter by Student / Class / Instructor / Discipline / Date |
| `attendance-report.html` | Attendance Report – View, Search, Total Classes Attended / Absent / Late, Filter by Student / Class, Print |

## Structure
```
css/style.css   shared styles (team colour variables, layout from template)
js/data.js      sample data + localStorage helpers
js/common.js    header, sidebar, footer, modal/toast helpers
```

## How to run
Open `index.html` in a browser (or use VS Code Live Server). No install needed.

Data is saved in the browser's localStorage. To reset the sample data, run
`resetDB()` in the browser console.

## Connecting to a database later
All data access is in `js/data.js` (`loadDB`, `saveDB`). Replace those with
`fetch()` calls to your backend (e.g. PHP + MySQL) when the team's database is ready.

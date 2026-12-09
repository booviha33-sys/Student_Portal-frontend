# CareerBridge — Student Internship & Job Portal (Frontend)

React 18 + Vite frontend for the Student Internship and Job Portal.

## Setup

1. Extract this ZIP.
2. Open the extracted `frontend` folder in VS Code.
3. Run:

```bash
npm install
```

4. Copy `.env.example` to `.env` and set your backend API base URL:

```env
VITE_API_URL=http://localhost:5000/api
```

5. Start the frontend:

```bash
npm run dev
```

Open the URL printed by Vite (normally http://localhost:5173).

## Included

- Responsive landing page
- Login and registration forms
- Student, recruiter and admin dashboard shells
- Job listing, search and filters
- Job details and application action
- Student profile and application tracking screens
- Protected routes and role-aware navigation
- Axios API client and authentication context
- Toast notifications

## Backend integration

The frontend expects these API routes by default:

- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/me`
- `GET /jobs`
- `GET /jobs/:id`
- `POST /jobs/:id/apply`
- `GET /students/profile`
- `PUT /students/profile`
- `GET /students/applications`
- `GET /recruiters/dashboard`
- `GET /admin/dashboard`

Your backend may use different route names or response shapes. If so, update `src/services/api.js` and the relevant pages. Authentication accepts a token from `data.token`, `data.accessToken`, or `data.data.token`, and a user from `data.user`, `data.profile`, or `data.data.user`.

Job listing gracefully falls back to clearly labelled sample opportunities if the API is unavailable; sample jobs are not real vacancies and cannot be applied to successfully.

## Notes

- Never put secrets or MongoDB credentials in frontend environment variables.
- Frontend environment variables prefixed with `VITE_` are public in the browser.
- This frontend does not replace backend authorization. Enforce permissions on the server too.

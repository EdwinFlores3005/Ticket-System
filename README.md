# Ticket System

A learning project for building a ticket-management app with React, Express, and SQLite.

## Current state

- **Frontend:** React 19, Vite, React Router, and Tabler styling. The app has Home, Tickets, Closed Tickets, and Open Tickets views. The ticket table still uses placeholder rows; it does not fetch API data yet.
- **Backend:** Express runs separately from the Vite frontend. It currently has GET routes for users and ticket lists. There are no POST routes yet.
- **Database:** SQLite is accessed from Node.js with `better-sqlite3`. The local database file is `data/ticketdesk.db`.
- **Data access:** `src/server/database/data-access/data-access.js` contains SQL statements and functions for users, tickets, ticket history, and ticket status labels.
- **API request collection:** `api-tests/ticket-system/` contains a Bruno collection for trying API requests.

## Database tables

- `Roles` stores role names.
- `Users` stores people and a `RoleId`; each user has one role.
- `Tickets` stores ticket details and the creator and assigned user IDs.
- `TicketHistory` stores changes for all tickets. Each entry refers to its ticket through `TicketId`.

Ticket status is stored as an integer:

| Value | Status |
| ---: | --- |
| 0 | New |
| 1 | Open |
| 2 | Pending |
| 3 | On Hold |
| 4 | Closed |

The migration file `src/server/database/migrations/001_ticket_status_integer.sql` records the conversion of the existing `Tickets.Status` column from text to integer. The project does not currently have an automated migration runner. `connection.js` creates tables that do not exist, but `CREATE TABLE IF NOT EXISTS` does not update an existing table.

## API routes

The Express API runs on port `3000`.

| Method | Route | Behavior |
| --- | --- | --- |
| GET | `/` | Returns a simple Express server message. |
| GET | `/users` | Returns user rows. This is currently a development endpoint; its query uses `SELECT *`, which includes `PasswordHash`. Do not use real user credentials with it. |
| GET | `/tickets/user/:userId` | Returns tickets assigned to the specified user. |
| GET | `/tickets/user/:userId/status/:status` | Returns tickets assigned to the specified user with that status. |
| GET | `/tickets/status/:status` | Returns all tickets with that status. |
| GET | `/tickets/unassigned` | Returns new tickets that have no assigned user. |

Route parameters such as `:userId` and `:status` are placeholders. Replace them with actual values when making a request, such as `/tickets/user/1/status/0`.

The data-access module also defines insert functions for tickets and ticket-history entries, but Express does not expose them through POST routes yet.

## Run locally

Install dependencies from the project root:

```sh
npm install
```

Start the Express API in one terminal:

```sh
node ./src/server/server.js
```

Start the React/Vite frontend in a second terminal:

```sh
npm run dev
```

Vite serves the frontend on port `5173` by default; Express serves the API on port `3000`. React-to-Express fetching has not been configured yet, so the browser may require either a Vite development proxy or Express CORS configuration before cross-origin requests work.

The SQLite database and its `-wal`/`-shm` sidecar files are local data. Do not commit them, especially if they contain real user information. `node_modules/` and `dist/` are generated folders and do not need to be committed.

## Next three steps

1. **Connect the React ticket views to the GET routes.** Choose a development user ID until the app has a login or current-user selection, configure the frontend-to-API connection, and show loading, error, and empty states.
2. **Add a POST route for ticket creation.** Validate the submitted fields, call the existing ticket insert function, and connect the route to a React form.
3. **Add status updates and history.** Create an endpoint that changes a ticket’s status and records the change in `TicketHistory`, then show the updated status in the app.

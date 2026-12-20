# MERN Task Manager
A personal productivity application for creating, editing, completing, filtering and deleting tasks. Tasks persist in MongoDB.

## Architecture
React/Vite browser client → Express REST API on port 5000 → Mongoose → MongoDB. The client maintains UI state and displays API errors; the server validates task titles and completion flags.

## Setup
Prerequisites: Node.js 20+, npm, Git, and a running local MongoDB or MongoDB Atlas connection string.
1. Run `npm run install:all` from the project root.
2. Copy `server/.env.example` to `server/.env` and set MONGODB_URI. Never commit credentials.
3. Run `npm run server` in one terminal and `npm run client` in another.
4. Open http://localhost:5173.

## API
GET /api/tasks lists tasks; POST /api/tasks creates a task (201); PUT /api/tasks/:id updates a task; DELETE /api/tasks/:id removes it (204). Invalid input returns 400, missing tasks 404, unexpected server errors 500. POST and PUT accept title and optional boolean completed.

## Testing
Run `npm test --prefix server` for validation unit tests. See TEST-RESULTS.txt for actual execution. Full integration and browser tests remain pending: create a task, refresh to verify persistence, edit, complete, filter, delete, submit blank title, and try an invalid ID. Record actual outcomes before submission.

## Code0 development experience — pending actual execution
Use Code0 on this Git repository for these activities. Record its actual answer, your independent verification and outcome for each; do not claim these activities were performed until completed.
1. Explain architecture and trace a task from React to MongoDB.
2. Review CRUD endpoints and HTTP status codes against server/index.js.
3. Review input validation and compare with validation.test.js.
4. Review React state and error handling; test suggested edge cases.
5. Review MongoDB persistence and identify limitations.

## Demonstration
Pending: run the application and add a real screenshot here, e.g. `![Task manager](docs/screenshot.png)`.

## Limitations
Single shared task list, no authentication, local-development CORS configuration, no production deployment. Full browser/API/database execution and Code0 usage have not been verified. Initial source was AI-assisted; candidate should review and understand each component.

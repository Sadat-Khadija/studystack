# StudyStack

StudyStack is a simple Express + EJS app for tracking subjects and assignments with MongoDB.

## Running the app
- Install dependencies: `npm install`
- Set Mongo connection in `.env`: `MONGODB_URI=mongodb://localhost:27017/studystack` (or your Atlas URI)
- Start server: `npm start` (or `npm run dev` with nodemon)
- Open: `http://localhost:3000`

## Data models
- Subject: `name`
- Assignment: `title`, `dueDate`, `status` (`todo|doing|done`), `subject` (ref Subject)

## Key routes
- Subjects
  - `GET /subjects` – list
  - `GET /subjects/new` – form
  - `POST /subjects` – create
  - `GET /subjects/:id/edit` – edit form
  - `PUT /subjects/:id` – update
  - `DELETE /subjects/:id` – delete (removes assignments in that subject)
- Assignments
  - `GET /assignments?subject=:subjectId` – list with optional subject filter
  - `GET /assignments/new` – form
  - `POST /assignments` – create
  - `GET /assignments/:id/edit` – edit form
  - `PUT /assignments/:id` – update
  - `DELETE /assignments/:id` – delete

## HTTP methods: quick guide
- `GET`: read data; in this app it renders lists or forms (e.g., `/subjects`, `/assignments/new`).
- `POST`: create new data; used when submitting the “new” forms to add subjects or assignments.
- `PUT`: replace/update existing data; used by edit forms to change subject names or assignment fields.
- `DELETE`: remove data; used by delete buttons/forms to remove a subject (and its assignments) or a single assignment.

Forms use `method-override` (`?_method=PUT`/`DELETE`) so HTML forms can trigger PUT/DELETE routes in Express.

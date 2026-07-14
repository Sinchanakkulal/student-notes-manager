# Student Notes Manager

A modern, responsive Student Notes Manager built using the **MEAN** stack (specifically **Angular**, **Node.js/Express**, and **MongoDB**). It features a glassmorphic dashboard design, secure JWT authentication, and full note CRUD functionalities.

## Project Structure

```text
student-notes-manager/
├── backend/
│   ├── config/
│   │   └── db.js                 # Mongo connection (with automatic in-memory fallback)
│   ├── controllers/
│   │   ├── authController.js     # Login handler (JWT token generation)
│   │   └── noteController.js     # Notes CRUD logic
│   ├── middleware/
│   │   └── auth.js               # JWT verification middleware
│   ├── models/
│   │   ├── User.js               # User Mongoose Schema
│   │   └── Note.js               # Note Mongoose Schema
│   ├── routes/
│   │   ├── auth.js               # Auth routing mapping
│   │   └── notes.js              # Notes routing mapping
│   ├── package.json              # Backend dependencies
│   └── server.js                 # Entry point & admin user seeder
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── add-note/         # Add note component
│   │   │   ├── dashboard/        # Dashboard list component
│   │   │   ├── edit-note/        # Edit note component
│   │   │   ├── guards/           # Functional route guards
│   │   │   ├── login/            # Login component
│   │   │   ├── models/           # TS Interfaces
│   │   │   ├── services/         # HTTP API Client services
│   │   │   ├── app.routes.ts     # Route mapping configuration
│   │   │   └── app.config.ts     # App providers configuration
│   │   └── styles.css            # Global CSS design tokens
│   └── package.json              # Frontend dependencies
└── README.md                     # Documentation
```

## Setup & Running

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- (Optional) Local MongoDB instance. If not installed, the application automatically runs a temporary in-memory MongoDB database.

---

### 1. Running the Backend

Open a terminal and navigate to the `backend/` directory:

```bash
cd backend
npm install
npm start
```

On start, the backend will:
1. Initialize the database connection (spinning up an in-memory MongoDB server if `MONGODB_URI` is not defined in `.env`).
2. Seed the default administrator credentials if they do not exist:
   - **Email**: `admin@test.com`
   - **Password**: `123456`
3. Listen on port `5000`.

---

### 2. Running the Frontend

Open another terminal and navigate to the `frontend/` directory:

```bash
cd frontend
npm start
```

The frontend CLI will compile the files and start the dev server at:
- **URL**: [http://localhost:4200](http://localhost:4200)

---

## Credentials (Demo)

Use these credentials to log in:
- **Email**: `admin@test.com`
- **Password**: `123456`

db password:
- **usename ***:`admin`
- **Password**: `SecurePassword123`

## APIs

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/login` | Authenticate user & return JWT token | No |
| `GET` | `/api/notes` | Get all notes for the authenticated user | Yes |
| `POST` | `/api/notes` | Create a new note | Yes |
| `PUT` | `/api/notes/:id` | Update an existing note | Yes |
| `DELETE` | `/api/notes/:id` | Delete a note | Yes |

# Ai tools used
I have used Github copilot and Antigravity IDE ,copilot to help with project planning, API design, debugging, JWT authentication, and improving the project structure. I implemented the integration, CRUD functionality, frontend, backend connectivity, and testing myself

# My experience
I enjoyed building this project because it gave me hands-on experience with Angular, Node.js, MongoDB Atlas, and JWT authentication. I am excited about the opportunity to learn, contribute, and grow in a startup environment like Binaried. Thank you for your time

# Challenges
Connecting Angular with Express APIs
JWT authentication
MongoDB connection

# Future Improvements
User registration
Search notes
Categories
Dark mode
Pagination
File attachments
# React Frontend Setup Guide

A separate React frontend has been created for the LF Desk Portal application. This document explains the setup and how to run both the backend and frontend.

## Project Structure

```
.
├── LF-Frontdesk/          # Spring Boot Backend
│   └── src/
│       └── main/
│           └── java/...   # Backend controllers and services
│
└── frontend/              # React Frontend (NEW)
    ├── public/
    ├── src/
    │   ├── components/    # React components
    │   ├── services/      # API service layer
    │   └── ...
    └── package.json
```

## Backend Changes

A new REST API controller has been added for authentication:

- **AuthController.java** (`/api/auth/login` and `/api/auth/signup`)
  - Provides JSON-based authentication endpoints for the React frontend
  - All controllers now have `@CrossOrigin(origins = "*")` for CORS support

## Frontend Features

The React frontend includes:

1. **Authentication**
   - Login page
   - Sign up page

2. **Main Pages**
   - Home page with service cards
   - Enrollment & Scheduling
   - Document Requests
   - Career Guidance booking
   - Mental Health Support requests

3. **Features**
   - React Router for navigation
   - API service layer for backend communication
   - Responsive design (matches original CSS)
   - Success/error notifications
   - Form validation

## Setup Instructions

### Prerequisites

1. **Backend Requirements:**
   - Java 17
   - Maven
   - MySQL/PostgreSQL database

2. **Frontend Requirements:**
   - Node.js (version 14 or higher)
   - npm or yarn

### Running the Backend

1. Navigate to the backend directory:
```bash
cd LF-Frontdesk
```

2. Make sure your database is configured in `application.properties`

3. Run the Spring Boot application:
```bash
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

### Running the Frontend

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will start on `http://localhost:3000` and automatically open in your browser.

### First Time Setup

If you're setting up the frontend for the first time:

```bash
cd frontend
npm install
npm start
```

## API Endpoints

The React frontend communicates with these backend endpoints:

- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User registration
- `POST /api/enrollments` - Create enrollment
- `POST /api/document-requests` - Create document request
- `POST /api/career-guidance` - Book career guidance session
- `POST /api/mental-health-support` - Submit mental health support request

## Development Workflow

1. **Start the backend first:**
   ```bash
   cd LF-Frontdesk
   mvn spring-boot:run
   ```

2. **Then start the frontend (in a new terminal):**
   ```bash
   cd frontend
   npm start
   ```

3. The frontend will automatically proxy API requests to `http://localhost:8080` (configured in `package.json`)

## Configuration

### Changing the API URL

If your backend runs on a different port or host, create a `.env` file in the `frontend` directory:

```env
REACT_APP_API_URL=http://localhost:8080/api
```

Or modify the proxy in `frontend/package.json`:
```json
"proxy": "http://localhost:8080"
```

## Production Build

To create a production build of the React app:

```bash
cd frontend
npm run build
```

This creates an optimized build in the `build/` directory that can be served statically or integrated with the Spring Boot backend.

## Troubleshooting

### CORS Issues
All backend controllers have `@CrossOrigin(origins = "*")` enabled. If you still encounter CORS issues, check:
- Backend is running on port 8080
- Frontend proxy is configured correctly

### API Connection Issues
- Verify the backend is running: `http://localhost:8080`
- Check browser console for error messages
- Verify API endpoints match between frontend and backend

### Port Conflicts
If port 3000 is already in use, React will prompt you to use a different port. Accept the suggestion or kill the process using port 3000.

## Notes

- The React frontend is completely separate from the Thymeleaf templates
- Both can coexist - you can use either the original HTML templates or the React app
- The React app uses the same styling as the original (CSS ported to React)
- Authentication state is not persisted (no token storage) - you may want to add JWT tokens for production use

## Next Steps (Optional Improvements)

1. Add JWT token authentication for secure sessions
2. Add protected routes (require login for certain pages)
3. Add state management (Redux or Context API) for global state
4. Add form validation library (e.g., Formik + Yup)
5. Add error boundaries for better error handling
6. Add loading states and skeletons
7. Add unit tests


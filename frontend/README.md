# LF Desk Portal - React Frontend

This is the React frontend for the LF Desk Portal application. It communicates with the Spring Boot backend API.

## Prerequisites

- Node.js (version 14 or higher)
- npm or yarn
- Running Spring Boot backend on `http://localhost:8080`

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

Start the development server:
```bash
npm start
```

The application will open in your browser at `http://localhost:3000`.

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── Footer.js
│   │   ├── Home.js
│   │   ├── Login.js
│   │   ├── SignUp.js
│   │   ├── Enrollment.js
│   │   ├── Documents.js
│   │   ├── Career.js
│   │   └── MentalHealth.js
│   ├── services/
│   │   └── api.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Features

- User authentication (Login/Signup)
- Home page with service cards
- Enrollment & Scheduling
- Document Requests
- Career Guidance booking
- Mental Health Support requests

## API Endpoints

The frontend communicates with the following backend endpoints:

- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User registration
- `POST /api/enrollments` - Create enrollment
- `POST /api/document-requests` - Create document request
- `POST /api/career-guidance` - Book career guidance session
- `POST /api/mental-health-support` - Submit mental health support request

## Configuration

The API base URL can be configured using the `REACT_APP_API_URL` environment variable. By default, it uses `http://localhost:8080/api`.

Create a `.env` file in the frontend directory to customize:
```
REACT_APP_API_URL=http://localhost:8080/api
```

## Building for Production

To create a production build:
```bash
npm run build
```

This will create an optimized build in the `build/` directory.


# HMCTS Task Tracker

This repository contains the solution for the HMCTS Developer Technical Test. It provides a simple Task Tracking system allowing caseworkers to efficiently document and manage their tasks.

The solution is split into two main parts:
- **Backend API**: A .NET Web API
- **Frontend App**: A React Single Page Application (SPA) powered by Vite and TypeScript

## Features
- Create, Read, Update, and Delete (CRUD) tasks.
- Each task includes:
  - Title
  - Description (optional)
  - Status (e.g., Pending, In Progress, Completed)
  - Due Date
- User-friendly interface connected to the backend API.

## Tech Stack

### Backend
- **Framework**: .NET (C#)
- **Database**: SQLite (via Entity Framework Core, ensuring easy local development without installing a standalone database server)
- **Containerization**: Docker

### Frontend
- **Framework**: React 19
- **Language**: TypeScript
- **Build Tool**: Vite

---

## Getting Started

You can run this application either fully containerized via Docker or locally via your host machine.

### Option 1: Running with Docker (Recommended)

The easiest way to build and run both the frontend and backend is using Docker Compose.

**Prerequisites:**
- [Docker](https://docs.docker.com/get-docker/) installed and running.

**Steps:**
1. Open a terminal in the root of the project.
2. Run the following command:
   ```bash
   docker-compose up --build
   ```
3. Once the containers are built and running, the application will be available at:
   - **Frontend UI**: [http://localhost:5173](http://localhost:5173)
   - **Backend API**: [http://localhost:5013](http://localhost:5013)
   - **API Documentation (Swagger)**: [http://localhost:5013/swagger/index.html](http://localhost:5013/swagger/index.html)

To stop the application, press `Ctrl+C` in the terminal and/or run `docker-compose down`.

### Option 2: Running Locally

If you prefer to run the applications directly on your machine without Docker, follow these steps.

**Prerequisites:**
- [.NET SDK](https://dotnet.microsoft.com/download)
- [Node.js](https://nodejs.org/) (v16+)

#### Running the Backend API
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Run the application (this will automatically restore dependencies and start the API):
   ```bash
   dotnet run --project Hmcts.Api
   ```
3. The API will start on `http://localhost:5013`. The SQLite database will be automatically initialized up on startup.

#### Running the Frontend Application
1. Open a *new* terminal window.
2. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
3. Install the NPM dependencies:
   ```bash
   npm install
   ```
4. Start the frontend development server:
   ```bash
   npm run dev
   ```
5. The frontend will start and be accessible at `http://localhost:5173`. Make sure the backend is also running so the frontend can properly fetch and retrieve tasks!

---

## API Endpoints

The backend exposes several RESTful API endpoints at `http://localhost:5013`:

- `GET /api/tasks` - Retrieve all tasks
- `GET /api/tasks/{id}` - Retrieve a specific task by ID
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/{id}` - Update an existing task (e.g. changing its status)
- `DELETE /api/tasks/{id}` - Delete a task

When the backend is running, you can explore and interact with these endpoints directly using the built-in [Swagger UI](http://localhost:5013/swagger/index.html).

## Testing

### Backend tests
To run the automated integration/unit tests for the backend API:
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Run the tests:
   ```bash
   dotnet test
   ```

## Design Decisions
- **SQLite Database**: SQLite was chosen as the database provider to keep the solution lightweight and easy to evaluate. It requires no complex database installation or setup scripts for the reviewer.
- **Docker Compose**: Provided a `docker-compose.yaml` to ensure a one-click setup to start the entire tech stack seamlessly.
- **Vite & React**: Utilized Vite for its fast hot-module replacement and better developer experience.

## Sample Output

Please see below image for frontend and backend working with sample data.
![image](./sample-output-20260417-1920.png)
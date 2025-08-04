# Task Manager API

A simple RESTful API for managing tasks, built with Node.js, Express, and MongoDB.

## Features

- Create, read, update, and delete tasks
- MongoDB database integration (Mongoose)
- Error handling middleware
- Environment variable support with `.env`
- Async/await and modern JavaScript

## Getting Started

### Prerequisites

- Node.js (v14 or higher recommended)
- MongoDB Atlas account or local MongoDB instance

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Amdjed117/Task-Manager-.git
   cd Task-Manager-/03-task-manager/starter
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root of the `starter` folder and add your MongoDB connection string:
   ```env
   MONGO_URI=your_mongodb_connection_string
   ```

### Running the App

```bash
npm start
```

The server will start on `http://localhost:3000` (or the port set in your `.env`).

## API Endpoints

- `GET    /api/v1/tasks` - Get all tasks
- `POST   /api/v1/tasks` - Create a new task
- `GET    /api/v1/tasks/:id` - Get a single task
- `PATCH  /api/v1/tasks/:id` - Update a task
- `DELETE /api/v1/tasks/:id` - Delete a task

## Project Structure

```
03-task-manager/
  starter/
    controllers/
    models/
    public/
    routers/
    .env
    app.js
    package.json
```

## License

MIT

---

> Built for learning and practice by [Amdjed117](https://github.com/Amdjed117)

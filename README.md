# Todo List Backend (Express + MongoDB)

This is a simple Todo List backend API built with **Express.js**, **MongoDB**, and **Mongoose**.  
The goal of this project was to learn how to build a basic CRUD application while understanding how backend applications are structured, how environment variables work, and how to use common middleware like **Morgan**.

Even though it is a small project, I tried to organize it in a clean and understandable way.

---

## Features

- Create a new task  
- Get all tasks  
- Get a single task by ID  
- Update a task  
- Delete a task  
- Request logging with Morgan  
- Environment variable management with dotenv  

---

## Folder Structure
I used the MVC pattern where i separate the model, controller, routes and the config functionalities in diffferent folder

### Why I arranged it this way (beginner explanation)
- The `models` folder stores my Mongoose schema.
- The `controllers` folder contains the logic for each API route.
- The `routes` folder stores the different endpoints.
- The database connection in the config folder

---

## Environment Variables

Create a `.env` file in the project root:

```

MONGODB_URI=your mongodb compass connection string
PORT=your port number

--- 

## API Endpoints

| Method | Endpoint         | Description       |
| ------ | ---------------- | ----------------- |
| POST   | `/api/tasks`     | Create a new task |
| GET    | `/api/tasks`     | Get all tasks     |
| GET    | `/api/tasks/:id` | Get one task      |
| PUT    | `/api/tasks/:id` | Update a task     |
| DELETE | `/api/tasks/:id` | Delete a task     |

---

## How to Run the Project Locally

### 1. Install dependencies

```bash
npm install
```

### 2. Create your `.env` file

Follow the format shown above.

### 3. Start the server

```bash
npm run dev
```

### 5. Test the API

You can use Postman, Thunder Client, or any REST tool.

Example request:

```
GET http://localhost:5000/api/tasks
```

---

## Assumptions I Made

* I used Morgan because it helped me see the requests in the terminal.
* I chose `/api/tasks` because most examples use this kind of structure.
* I enabled timestamps so I could easily see when tasks were created or updated.
* The structure is simple because I am still learning and didn’t want to overcomplicate things.

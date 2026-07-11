# Task Organizer Backend

Node.js and Express.js backend for the Task Organizer application.

## Data entities

- `Category`: `id`, `name`
- `Task`: `id`, `title`, `categoryId`

One category can contain many tasks. Each task belongs to one category through `categoryId`.

## Run locally

```bash
cd backend
npm install
npm start
```

The API runs at `http://localhost:3001` by default.

## API endpoints

| Method | URL | Description |
|---|---|---|
| POST | `/api/categories` | Create a category |
| GET | `/api/categories` | List all categories |
| PUT | `/api/categories/:id` | Update a category |
| DELETE | `/api/categories/:id` | Delete a category and its related tasks |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | List all tasks |
| GET | `/api/tasks?categoryId=:categoryId` | List tasks in one category |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Example requests

Create a category:

```json
{
  "name": "Personal"
}
```

Create a task:

```json
{
  "title": "Read chapter 5",
  "categoryId": "22222222-2222-4222-8222-222222222222"
}
```

Data is stored persistently in JSON files inside the `backend/data` directory.

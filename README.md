# Task Tracker CLI


# Project URL
<!-- https://roadmap.sh/projects/task-tracker -->


A simple Command Line Interface (CLI) to track and manage your tasks.
## Features

- Add tasks with a description.
- Update task descriptions.
- Delete tasks by ID.
- Mark tasks as `in-progress` or `done`.
- List all tasks.
- List tasks filtered by status (`todo`, `in-progress`, `done`).

## Usage

Run the script using `node task-cli.js`.

### Commands

**Add a new task:**
```bash
node task-cli.js add "Task description"
```

**List all tasks:**
```bash
node task-cli.js list
```

**List tasks by status:**
```bash
node task-cli.js list done
node task-cli.js list todo
node task-cli.js list in-progress
```

**Update a task:**
```bash
node task-cli.js update <id> "New task description"
```

**Delete a task:**
```bash
node task-cli.js delete <id>
```

**Mark as in-progress:**
```bash
node task-cli.js mark-in-progress <id>
```

**Mark as done:**
```bash
node task-cli.js mark-done <id>
```

## Data Storage

Tasks are stored in a `tasks.json` file in the project directory. Each task has:
- `id`: Unique identifier.
- `description`: Task text.
- `status`: current status.
- `createdAt`: ISO timestamp.
- `updatedAt`: ISO timestamp.

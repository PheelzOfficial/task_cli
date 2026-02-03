#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const TASKS_FILE = path.join(process.cwd(), 'tasks.json');

// Initialize tasks.json if it doesn't exist
if (!fs.existsSync(TASKS_FILE)) {
    fs.writeFileSync(TASKS_FILE, JSON.stringify([], null, 2));
}

const getTasks = () => {
    try {
        const data = fs.readFileSync(TASKS_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
};

const saveTasks = (tasks) => {
    fs.writeFileSync(TASKS_FILE, JSON.stringify(tasks, null, 2));
};

const add = (description) => {
    if (!description) {
        console.log('Error: Please provide a task description.');
        return;
    }

    const tasks = getTasks();
    const newTask = {
        id: tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1,
        description,
        status: 'todo',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    tasks.push(newTask);
    saveTasks(tasks);
    console.log(`Task added successfully (ID: ${newTask.id})`);
};

const list = (status) => {
    let tasks = getTasks();
    if (status) {
        tasks = tasks.filter(t => t.status === status);
    }

    if (tasks.length === 0) {
        console.log('No tasks found.');
        return;
    }

    console.log('ID | Status | Created At | Description');
    console.log('-'.repeat(50));
    tasks.forEach(t => {
        console.log(`${t.id} | ${t.status} | ${t.createdAt} | ${t.description}`);
    });
};

const update = (id, description) => {
    if (!id || !description) {
        console.log('Error: Please provide task ID and new description.');
        return;
    }

    const tasks = getTasks();
    const taskIndex = tasks.findIndex(t => t.id === parseInt(id));

    if (taskIndex === -1) {
        console.log(`Error: Task with ID ${id} not found.`);
        return;
    }

    tasks[taskIndex].description = description;
    tasks[taskIndex].updatedAt = new Date().toISOString();
    saveTasks(tasks);
    console.log(`Task ${id} updated successfully.`);
};

const deleteTask = (id) => {
    if (!id) {
        console.log('Error: Please provide task ID.');
        return;
    }

    let tasks = getTasks();
    const initialLength = tasks.length;
    tasks = tasks.filter(t => t.id !== parseInt(id));

    if (tasks.length === initialLength) {
        console.log(`Error: Task with ID ${id} not found.`);
        return;
    }

    saveTasks(tasks);
    console.log(`Task ${id} deleted successfully.`);
};

const markStatus = (id, status) => {
    if (!id) {
        console.log('Error: Please provide task ID.');
        return;
    }

    const tasks = getTasks();
    const taskIndex = tasks.findIndex(t => t.id === parseInt(id));

    if (taskIndex === -1) {
        console.log(`Error: Task with ID ${id} not found.`);
        return;
    }

    tasks[taskIndex].status = status;
    tasks[taskIndex].updatedAt = new Date().toISOString();
    saveTasks(tasks);
    console.log(`Task ${id} marked as ${status}.`);
};

const args = process.argv.slice(2);
const command = args[0];

switch (command) {
    case 'add':
        add(args[1]);
        break;
    case 'list':
        list(args[1]);
        break;
    case 'update':
        update(args[1], args[2]);
        break;
    case 'delete':
        deleteTask(args[1]);
        break;
    case 'mark-in-progress':
        markStatus(args[1], 'in-progress');
        break;
    case 'mark-done':
        markStatus(args[1], 'done');
        break;
    default:
        console.log('Usage: task-cli <command> [arguments]');
        console.log('Available commands: add, update, delete, mark-in-progress, mark-done, list');
        break;
}

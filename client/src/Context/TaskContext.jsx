// src/context/TaskContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";

const TaskContext = createContext();
export const useTaskContext = () => useContext(TaskContext);

// Use Vite env or fallback to localhost
const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

    export const TaskProvider = ({ children }) => {
    const [tasks, setTasks] = useState([]); // all tasks from server
    const [filter, setFilter] = useState("all"); // all | completed | todo
    const [loading, setLoading] = useState(false);

    // Fetch tasks
    const fetchTasks = async () => {
        setLoading(true);
        try {
        const res = await fetch(`${API}/tasks`);
        const data = await res.json();
        setTasks(data);
        } catch (err) {
        console.error("Fetch tasks error:", err);
        } finally {
        setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // Derived filtered list
    const filteredTasks = tasks.filter((t) => {
        if (filter === "all") return true;
        if (filter === "completed") return t.status === "completed";
        if (filter === "todo") return t.status === "todo" || t.status === "To Do" || t.status === "ToDo";
        return true;
    });

    // Add task
    const addTask = async ({ title, description, status = "todo" }) => {
        try {
        const res = await fetch(`${API}/tasks`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, description, status }),
        });
        const newTask = await res.json();
        setTasks((prev) => [...prev, newTask]);
        return newTask;
        } catch (err) {
        console.error("Add task error:", err);
        throw err;
        }
    };

    // Delete
    const deleteTask = async (taskId) => {
        try {
        await fetch(`${API}/tasks/${taskId}`, { method: "DELETE" });
        setTasks((prev) => prev.filter((t) => t._id !== taskId));
        } catch (err) {
        console.error("Delete task error:", err);
        }
    };

    // Edit (title/description/status)
    const editTask = async (taskId, updates = {}) => {
        try {
        const res = await fetch(`${API}/tasks/${taskId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updates),
        });
        const updated = await res.json();
        setTasks((prev) => prev.map((t) => (t._id === taskId ? updated : t)));
        return updated;
        } catch (err) {
        console.error("Edit task error:", err);
        throw err;
        }
    };

    // Update status helper (e.g., mark completed)
    const updateTaskStatus = async (taskId, status) => {
        return editTask(taskId, { status });
    };

    const handleFilterClick = (value) => setFilter(value);

    return (
        <TaskContext.Provider
        value={{
            tasks,
            filteredTasks,
            loading,
            addTask,
            deleteTask,
            editTask,
            updateTaskStatus,
            handleFilterClick,
            fetchTasks,
            currentFilter: filter,
        }}
        >
        {children}
        </TaskContext.Provider>
    );
    };

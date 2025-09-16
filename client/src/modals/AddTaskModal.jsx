    // src/modals/AddTaskModal.jsx
    import React, { useState } from "react";
    import { useTaskContext } from "../Context/TaskContext.jsx";

    export default function AddTaskModal({ isOpen, closeModal }) {
    const { addTask } = useTaskContext();
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("todo");
    const [loading, setLoading] = useState(false);

    const submit = async (e) => {
        e.preventDefault();
        if (!title.trim()) return;
        setLoading(true);
        try {
        await addTask({ title: title.trim(), description: description.trim(), status });
        setTitle("");
        setDescription("");
        setStatus("todo");
        closeModal();
        } catch (err) {
        console.error(err);
        } finally {
        setLoading(false);
        }
    };

    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-40 flex items-start justify-center pt-20 modal-backdrop">
        <div className="bg-white w-full max-w-md rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Add New Task</h3>
            <button onClick={closeModal} className="text-gray-600">✕</button>
            </div>

            <form onSubmit={submit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium">Title</label>
                <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-1 block w-full border rounded px-3 py-2"
                required
                />
            </div>

            <div>
                <label className="block text-sm font-medium">Description</label>
                <input
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="mt-1 block w-full border rounded px-3 py-2"
                />
            </div>

            <div>
                <label className="block text-sm font-medium">Status</label>
                <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="mt-1 block w-full border rounded px-3 py-2"
                >
                <option value="todo">To Do</option>
                <option value="completed">Completed</option>
                </select>
            </div>

            <div className="flex justify-end gap-2">
                <button type="button" onClick={closeModal} className="px-4 py-2 rounded border">
                Cancel
                </button>
                <button type="submit" className="px-4 py-2 rounded bg-blue-600 text-white">
                {loading ? "Adding..." : "Add Task"}
                </button>
            </div>
            </form>
        </div>
        </div>
    );
    }

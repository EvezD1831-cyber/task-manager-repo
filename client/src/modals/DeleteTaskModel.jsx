// src/modals/DeleteModal.jsx
import React from "react";
import { useTaskContext } from "../Context/TaskContext.jsx";

    export default function DeleteModal({ isOpen, closeModal, taskId }) {
    const { deleteTask } = useTaskContext();

    const handleDelete = async () => {
        if (!taskId) return;
        await deleteTask(taskId);
        closeModal();
    };

    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-40 flex items-center justify-center modal-backdrop">
        <div className="bg-white w-full max-w-sm rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-semibold mb-4">Confirm Delete</h3>
            <p>Are you sure you want to delete this task?</p>
            <div className="mt-6 flex justify-end gap-2">
            <button onClick={closeModal} className="px-4 py-2 rounded border">Cancel</button>
            <button onClick={handleDelete} className="px-4 py-2 rounded bg-red-600 text-white">Delete</button>
            </div>
        </div>
        </div>
    );
    }

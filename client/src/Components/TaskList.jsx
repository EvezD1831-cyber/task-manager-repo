// src/components/TaskList.jsx
import React, { useState } from "react";
import { useTaskContext } from "../Context/TaskContext.jsx";
import DeleteModal from "../modals/DeleteTaskModel.jsx";
import EditTaskModal from "../modals/EditTaskModal.jsx";

    function statusColor(status) {
    if (!status) return "bg-gray-100";
    const s = status.toLowerCase();
    if (s.includes("completed")) return "bg-green-100";
    if (s.includes("todo") || s.includes("to do")) return "bg-yellow-100";
    return "bg-gray-100";
    }

    export default function TaskList() {
    const { filteredTasks, updateTaskStatus, deleteTask } = useTaskContext();
    const [openDropdown, setOpenDropdown] = useState(null);
    const [deleteId, setDeleteId] = useState(null);
    const [editPayload, setEditPayload] = useState(null);

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-10">
        {filteredTasks.map((task) => (
            <div key={task._id} className={`rounded-lg shadow ${statusColor(task.status)}`}>
            <div className="p-5 relative">
                <div className="flex justify-between items-start">
                <div>
                    <h3 className="text-xl font-semibold">{task.title}</h3>
                    <p className="text-sm text-gray-700 mt-2">{task.description}</p>
                </div>

                <div className="relative">
                    <button
                    onClick={() => setOpenDropdown(openDropdown === task._id ? null : task._id)}
                    className="p-2 focus:outline-none"
                    >
                    <svg className="w-6 h-6 text-gray-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                    </button>

                    {openDropdown === task._id && (
                    <div className="absolute right-0 mt-2 w-44 bg-white border rounded shadow z-20">
                        <button
                        onClick={() => {
                            setEditPayload(task);
                            setOpenDropdown(null);
                        }}
                        className="block w-full text-left px-4 py-2 hover:bg-gray-50"
                        >
                        Edit
                        </button>
                        <button
                        onClick={() => {
                            setDeleteId(task._id);
                            setOpenDropdown(null);
                        }}
                        className="block w-full text-left px-4 py-2 text-red-600 hover:bg-red-50"
                        >
                        Delete
                        </button>
                        {String(task.status).toLowerCase() !== "completed" && (
                        <button
                            onClick={() => {
                            updateTaskStatus(task._id, "completed");
                            setOpenDropdown(null);
                            }}
                            className="block w-full text-left px-4 py-2 hover:bg-gray-50"
                        >
                            Mark as Completed
                        </button>
                        )}
                    </div>
                    )}
                </div>
                </div>
            </div>
            </div>
        ))}

        {/* Modals */}
        <DeleteModal
            isOpen={Boolean(deleteId)}
            closeModal={() => setDeleteId(null)}
            taskId={deleteId}
        />
        <EditTaskModal
            isOpen={Boolean(editPayload)}
            closeModal={() => setEditPayload(null)}
            task={editPayload}
        />
        </div>
    );
    }

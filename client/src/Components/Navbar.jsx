// src/components/Navbar.jsx
import React, { useState } from "react";
import AddTaskModal from "../modals/AddTaskModal.jsx";

    export default function Navbar() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
        <nav className="bg-[#2f3a44] text-white py-4">
            <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
                <h1 className="text-xl font-bold">Task Manager</h1>
            </div>
            <div>
                <button
                onClick={() => setIsModalOpen(true)}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded shadow"
                >
                Add
                </button>
            </div>
            </div>
        </nav>
        <AddTaskModal isOpen={isModalOpen} closeModal={() => setIsModalOpen(false)} />
        </>
    );
    }

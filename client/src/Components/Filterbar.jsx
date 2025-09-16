// src/components/FilterBar.jsx
import React from "react";
import { useTaskContext } from "../Context/TaskContext.jsx";

    export default function FilterBar() {
    const { handleFilterClick, currentFilter } = useTaskContext();

    const filters = [
        { label: "All", value: "all" },
        { label: "Completed", value: "completed" },
        { label: "To+Do", value: "todo" },
    ];

    return (
        <div className="flex justify-center my-8">
        <div className="inline-flex rounded-lg overflow-hidden shadow">
            {filters.map((f, i) => {
            const active = currentFilter === f.value;
            return (
                <button
                key={f.value}
                onClick={() => handleFilterClick(f.value)}
                className={`px-6 py-2 font-medium ${
                    active ? "bg-blue-600 text-white" : "bg-blue-100 text-blue-700"
                } ${i === 0 ? "rounded-l-lg" : ""} ${i === filters.length - 1 ? "rounded-r-lg" : ""}`}
                >
                {f.label}
                </button>
            );
            })}
        </div>
        </div>
    );
    }

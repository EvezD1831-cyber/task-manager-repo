// import { useState } from 'react'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//         <h1>Task Manager (React + Tailwind CDN)</h1>
//     </>
//   )
// }

// import { useState, useEffect } from "react";

// function App() {
//   const [tasks, setTasks] = useState([]);
//   const [form, setForm] = useState({ title: "", description: "" });

//   // Fetch tasks from backend
//   useEffect(() => {
//     fetch("http://localhost:5000/tasks")
//       .then((res) => res.json())
//       .then((data) => setTasks(data))
//       .catch((err) => console.error("Error fetching tasks:", err));
//   }, []);

//   // Handle input
//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   // Handle submit
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const res = await fetch("http://localhost:5000/tasks", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ ...form, status: "pending" }),
//     });
//     const newTask = await res.json();
//     setTasks([...tasks, newTask]);
//     setForm({ title: "", description: "" });
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
//       <h1 className="text-3xl font-bold text-blue-600 mb-6">
//         Task Manager
//       </h1>

//       {/* Task Form */}
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white shadow-md rounded-lg p-6 w-96 mb-8"
//       >
//         <input
//           type="text"
//           name="title"
//           value={form.title}
//           onChange={handleChange}
//           placeholder="Task Title"
//           className="w-full p-2 border rounded mb-3"
//           required
//         />
//         <textarea
//           name="description"
//           value={form.description}
//           onChange={handleChange}
//           placeholder="Task Description"
//           className="w-full p-2 border rounded mb-3"
//         />
//         <button
//           type="submit"
//           className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
//         >
//           Add Task
//         </button>
//       </form>

//       {/* Task List */}
//       <div className="w-96 space-y-3">
//         {tasks.map((task) => (
//           <div
//             key={task._id}
//             className="bg-white p-4 rounded-lg shadow flex justify-between items-center"
//           >
//             <div>
//               <h2 className="font-semibold">{task.title}</h2>
//               <p className="text-sm text-gray-600">{task.description}</p>
//             </div>
//             <span
//               className={`px-2 py-1 rounded text-xs ${
//                 task.status === "pending"
//                   ? "bg-yellow-200 text-yellow-800"
//                   : "bg-green-200 text-green-800"
//               }`}
//             >
//               {task.status}
//             </span>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default App

// src/App.jsx
import React from "react";
import { TaskProvider } from "./Context/TaskContext.jsx";
import Navbar from "./Components/Navbar.jsx";
import FilterBar from "./Components/Filterbar.jsx";
import TaskList from "./Components/TaskList.jsx";

export default function App() {
  return (
    <TaskProvider>
      <div className="min-h-screen bg-white">
        <Navbar />
        <main className="max-w-6xl mx-auto px-6">
          <FilterBar />
          <TaskList/>
        </main>
      </div>
    </TaskProvider>
  );
}


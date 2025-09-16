//Business logic for tasks
import Task from "../models/Task.js";

// Get all tasks
export const getTasks = async (req, res) => {
  try {
    console.log("📥 GET /task called");
    const tasks = await Task.find();
    res.json(tasks);
  } catch (err) {
    console.error("❌ Error fetching tasks:", err);
    res.status(500).json({ message: err.message });
  }
};

// Create task
export const createTask = async (req, res) => {
  try {
    console.log("📥 POST /tasks called with:", req.body);
    const newTask = new Task(req.body);
    const savedTask = await newTask.save();
    res.status(201).json(savedTask);
  } catch (err) {
    console.error("❌ Error creating task:", err);
    res.status(400).json({ message: err.message });
  }
};

// Update task
export const updateTask = async (req, res) => {
    try {
      console.log("📥 PUT /tasks/:id called with:", req.body);
        const updatedTask = await Task.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
        );
        if (!updatedTask) return res.status(404).json({ message: "Task not found" });
        res.json(updatedTask);
    } catch (err) {
      console.error("❌ Error updating task:", err);
        res.status(400).json({ message: err.message });
    }
    };

    // Delete task
    export const deleteTask = async (req, res) => {
    try {
      console.log("📥 DELETE /tasks/:id called");
        const deletedTask = await Task.findByIdAndDelete(req.params.id);
        if (!deletedTask) return res.status(404).json({ message: "Task not found" });
        res.json({ message: "Task deleted" });
    } catch (err) {
      console.error("❌ Error deleting task:", err);
    res.status(500).json({ message: err.message });
}
};

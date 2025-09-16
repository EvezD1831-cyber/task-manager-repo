//entry point
import express from "express";
// import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import taskRoutes from "./routes/taskRoutes.js";

dotenv.config();
connectDB();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/tasks", taskRoutes );

    // mongoose
    // .connect(process.env.MONGODB_URI)
    // .then(() => console.log("✅ Database Connected!"))
    // .catch((err) => console.error("❌ Database connection error:", err));

    // const taskSchema = new mongoose.Schema({
    // title: String,
    // description: String,
    // status: String,
    // });

    // const Task = mongoose.model("Task", taskSchema);

    // // Middleware to fetch a single task
    // async function getTask(req, res, next) {
    // try {
    //     const task = await Task.findById(req.params.id);
    //     if (!task) {
    //     return res.status(404).json({ message: "Task not found" });
    //     }
    //     res.task = task;
    //     next();
    // } catch (err) {
    //     return res.status(500).json({ message: err.message });
    // }
    // }

    // // Routes
    // app.get("/tasks", async (req, res) => {
    // try {
    //     const tasks = await Task.find();
    //     res.json(tasks);
    // } catch (err) {
    //     res.status(500).json({ message: err.message });
    // }
    // });

    // app.post("/tasks", async (req, res) => {
    // const task = new Task({
    //     title: req.body.title,
    //     description: req.body.description,
    //     status: req.body.status,
    // });
    // try {
    //     const newTask = await task.save();
    //     res.status(201).json(newTask);
    // } catch (err) {
    //     res.status(400).json({ message: err.message });
    // }
    // });

    // app.put("/tasks/:id", getTask, async (req, res) => {
    // if (req.body.title != null) res.task.title = req.body.title;
    // if (req.body.description != null) res.task.description = req.body.description;
    // if (req.body.status != null) res.task.status = req.body.status;

    // try {
    //     const updatedTask = await res.task.save();
    //     res.json(updatedTask);
    // } catch (err) {
    //     res.status(400).json({ message: err.message });
    // }
    // });

    // app.delete("/tasks/:id", getTask, async (req, res) => {
    // try {
    //     await res.task.deleteOne();
    //     res.json({ message: "Task deleted" });
    // } catch (err) {
    //     res.status(500).json({ message: err.message });
    // }
    // });

    app.listen(port, () => {
    console.log(`🚀 Server running on http://localhost: ${port}`);
    });

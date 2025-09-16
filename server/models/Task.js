//Mongoose Task model
import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
title: { type: String, required: true },
description: String,
status: { type: String, default: "pending" },
}, { timestamps: true });

const Task = mongoose.model("Task", taskSchema);

export default Task;

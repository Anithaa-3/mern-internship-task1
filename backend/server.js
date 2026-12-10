
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Student Schema
const studentSchema = new mongoose.Schema({
    name: String,
    department: String,
    year: Number
});

const Student = mongoose.model("Student", studentSchema);

// GET API - Get all students
app.get("/api/students", async (req, res) => {
    try {
        const students = await Student.find();
        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// POST API - Add student
app.post("/api/students", async (req, res) => {
    try {
        const student = new Student(req.body);
        await student.save();

        res.status(201).json(student);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// Connect MongoDB and start server
async function startServer() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully");

        app.listen(5000, () => {
            console.log("Server running on port 5000");
        });

    } catch (error) {
        console.log("MongoDB Connection Failed:");
        console.log(error.message);
        process.exit(1);
    }
}

startServer();

const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const db = require("./db");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Test Route
app.get("/", (req, res) => {
    res.send("Mini CRM Backend Running...");
});

// Add New Lead
app.post("/addLead", (req, res) => {
    const { name, email, source, status, notes, follow_up_date } = req.body;

    const sql = "INSERT INTO leads (name, email, source, status, notes, follow_up_date) VALUES (?, ?, ?, ?, ?, ?)";

    db.query(sql, [name, email, source, status, notes, follow_up_date], (err, result) => {
        if (err) {
            res.status(500).json({ message: "Error inserting lead", error: err });
        } else {
            res.json({ message: "Lead added successfully!" });
        }
    });
});

// Get All Leads
app.get("/leads", (req, res) => {
    const sql = "SELECT * FROM leads";

    db.query(sql, (err, result) => {
        if (err) {
            res.status(500).json({ message: "Error fetching leads", error: err });
        } else {
            res.json(result);
        }
    });
});

// Delete Lead
app.delete("/deleteLead/:id", (req, res) => {
    const id = req.params.id;

    const sql = "DELETE FROM leads WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            res.status(500).json({ message: "Error deleting lead", error: err });
        } else {
            res.json({ message: "Lead deleted successfully!" });
        }
    });
});

// Update Lead (Status + Notes + Follow-up Date)
app.put("/updateLead/:id", (req, res) => {
    const id = req.params.id;
    const { status, notes, follow_up_date } = req.body;

    const sql = "UPDATE leads SET status=?, notes=?, follow_up_date=? WHERE id=?";

    db.query(sql, [status, notes, follow_up_date, id], (err, result) => {
        if (err) {
            res.status(500).json({ message: "Error updating lead", error: err });
        } else {
            res.json({ message: "Lead updated successfully!" });
        }
    });
});

// Start Server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});

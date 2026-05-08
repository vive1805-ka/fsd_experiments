const express = require("express");
const { Pool } = require("pg");

const app = express();
app.use(express.json());

/* ---------------- POSTGRES CONNECTION ---------------- */
const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "employeeDB",
    password: "your_password",   // change this
    port: 5432
});

/* ---------------- CREATE TABLE (optional run once) ---------------- */
/*
CREATE TABLE employees (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  department VARCHAR(50),
  salary INT
);
*/

/* ---------------- CREATE EMPLOYEE ---------------- */
app.post("/employees", async (req, res) => {
    try {
        const { name, department, salary } = req.body;

        const result = await pool.query(
            "INSERT INTO employees (name, department, salary) VALUES ($1, $2, $3) RETURNING *",
            [name, department, salary]
        );

        res.json({
            message: "Employee Added Successfully",
            data: result.rows[0]
        });

    } catch (err) {
        res.status(500).json(err.message);
    }
});

/* ---------------- GET ALL EMPLOYEES ---------------- */
app.get("/employees", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM employees");
        res.json(result.rows);

    } catch (err) {
        res.status(500).json(err.message);
    }
});

/* ---------------- GET EMPLOYEE BY ID ---------------- */
app.get("/employees/:id", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM employees WHERE id = $1",
            [req.params.id]
        );

        if (result.rows.length === 0) {
            return res.json({ message: "Employee not found" });
        }

        res.json(result.rows[0]);

    } catch (err) {
        res.status(500).json(err.message);
    }
});

/* ---------------- UPDATE EMPLOYEE ---------------- */
app.put("/employees/:id", async (req, res) => {
    try {
        const { name, department, salary } = req.body;

        const result = await pool.query(
            "UPDATE employees SET name=$1, department=$2, salary=$3 WHERE id=$4 RETURNING *",
            [name, department, salary, req.params.id]
        );

        res.json({
            message: "Employee Updated Successfully",
            data: result.rows[0]
        });

    } catch (err) {
        res.status(500).json(err.message);
    }
});

/* ---------------- DELETE EMPLOYEE ---------------- */
app.delete("/employees/:id", async (req, res) => {
    try {
        await pool.query("DELETE FROM employees WHERE id=$1", [req.params.id]);

        res.json({
            message: "Employee Deleted Successfully"
        });

    } catch (err) {
        res.status(500).json(err.message);
    }
});

/* ---------------- START SERVER ---------------- */
app.listen(3000, () => {
    console.log("Employee API running on http://localhost:3000");
});
import express from "express";

const app = express();

app.use(express.json());
// Student data array
let students = [
  { id: 1, name: "Ali", email: "ali@example.com", age: 20 },
  { id: 2, name: "Sara", email: "sara@example.com", age: 22 }
];
// Show single student by ID
app.get("/students/:id", (req, res) => {
  const id = parseInt(req.params.id); // URL se id nikalna
  const student = students.find(s => s.id === id); // array me search karna

  if (!student) {
    return res.status(404).json({ error: "Student not found" });
  }

  res.json(student);
});
// Add new student
app.post("/students", (req, res) => {
  const { name, email, age } = req.body;

  // Simple validation
  if (!name || !email.includes("@") || age <= 0) {
    return res.status(400).json({ error: "Invalid input" });
  }

  const newStudent = {
    id: students.length + 1,
    name,
    email,
    age
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
});
// Update student by ID
app.put("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({ error: "Student not found" });
  }

  const { name, email, age } = req.body;

  // Validation
  if (!name || !email.includes("@") || age <= 0) {
    return res.status(400).json({ error: "Invalid input" });
  }

  student.name = name;
  student.email = email;
  student.age = age;

  res.json(student);
});
// Delete student by ID
app.delete("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = students.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Student not found" });
  }

  students.splice(index, 1);
  res.json({ message: "Student deleted successfully" });
});
// Search students by name (query parameter)
app.get("/search", (req, res) => {
  const { name } = req.query; // query se name nikalna

  if (!name) {
    return res.status(400).json({ error: "Name query is required" });
  }

  const results = students.filter(s =>
    s.name.toLowerCase().includes(name.toLowerCase())
  );

  res.json(results);
});
// Show all students
app.get("/students", (req, res) => {
  res.json(students);
});

app.get("/", (req, res) => {
  res.send("Student API is running...");
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
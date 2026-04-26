import { useState } from "react";
import ReactDOM from "react-dom/client";

import StudentList from "./components/StudentList";
import Controls from "./components/Controls";
import "./style.css";

function App() {
  const [students, setStudents] = useState([
    { name: "Ravi", age: 22, course: "MERN Stack", status: "Ongoing" },
    { name: "Meena", age: 20, course: "Python", status: "Ongoing" },
    { name: "Manoj", age: 19, course: "Python", status: "Ongoing" },
    { name: "Diva", age: 20, course: "MERN Stack", status: "Ongoing" },
    { name: "Arun", age: 23, course: "Java", status: "Completed" }
  ]);

  const [filtered, setFiltered] = useState(students);

  // Update Ravi
  const updateRavi = () => {
    const updated = students.map(s =>
      s.name === "Ravi" ? { ...s, status: "Completed" } : s
    );
    setStudents(updated);
    setFiltered(updated);
  };

  // Add Deepak
  const addDeepak = () => {
    const updated = [
      ...students,
      { name: "Deepak", age: 24, course: "MERN Stack", status: "Ongoing" }
    ];
    setStudents(updated);
    setFiltered(updated);
  };

  // Delete Meena
  const deleteMeena = () => {
    const updated = students.filter(s => s.name !== "Meena");
    setStudents(updated);
    setFiltered(updated);
  };

  // Filters
  const ageGreater = () => setFiltered(students.filter(s => s.age > 21));
  const ageLess = () => setFiltered(students.filter(s => s.age < 22));

  const mernPython = () =>
    setFiltered(students.filter(s =>
      ["MERN Stack", "Python"].includes(s.course)
    ));

  const andCondition = () =>
    setFiltered(students.filter(s =>
      s.age > 20 && s.course === "MERN Stack"
    ));

  const orCondition = () =>
    setFiltered(students.filter(s =>
      s.course === "Java" || s.course === "Python"
    ));

  const statusExists = () =>
    setFiltered(students.filter(s => s.status));

  const reset = () => setFiltered(students);

  return (
    <div className="container">
      <h1>Student Dashboard</h1>

      <Controls
        updateRavi={updateRavi}
        addDeepak={addDeepak}
        deleteMeena={deleteMeena}
        ageGreater={ageGreater}
        ageLess={ageLess}
        mernPython={mernPython}
        andCondition={andCondition}
        orCondition={orCondition}
        statusExists={statusExists}
        reset={reset}
      />

      <StudentList students={filtered} />
    </div>
  );
}

export default App;


const rootElement = document.getElementById("root");

const root = ReactDOM.createRoot(rootElement);
root.render(<App></App>);

import React, { useState } from "react";
import "./App.css";
import AssignmentForm from "./components/AssignmentForm";
import AssignmentList from "./components/AssignmentList";
import Dashboard from "./components/Dashboard";
import SubjectFilter from "./components/SubjectFilter";

function App() {
  const [assignments, setAssignments] = useState([]);
  const [filterSubject, setFilterSubject] = useState("All");

  const addAssignment = (assignment) => {
    setAssignments([...assignments, assignment]);
  };

  const updateStatus = (id, status) => {
    setAssignments(
      assignments.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  const filteredAssignments =
    filterSubject === "All"
      ? assignments
      : assignments.filter(
          (item) => item.subject === filterSubject
        );

  return (
    <div className="App">
      <h1>College Assignment Submission Tracker</h1>

      <Dashboard assignments={assignments} />

      <AssignmentForm addAssignment={addAssignment} />

      <SubjectFilter
        assignments={assignments}
        setFilterSubject={setFilterSubject}
      />

      <AssignmentList
        assignments={filteredAssignments}
        updateStatus={updateStatus}
      />
    </div>
  );
}

export default App;
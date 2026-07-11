import React, { useState } from "react";

function AssignmentForm({ addAssignment }) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    addAssignment({
      id: Date.now(),
      title,
      subject,
      dueDate,
      status: "Pending"
    });

    setTitle("");
    setSubject("");
    setDueDate("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Assignment</h2>

      <input
        type="text"
        placeholder="Assignment Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      />

      <br /><br />

      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      <br /><br />

      <button type="submit">Add Assignment</button>
    </form>
  );
}

export default AssignmentForm;
import React from "react";

function AssignmentList({ assignments, updateStatus }) {
  return (
    <div>
      <h2>Assignments</h2>

      {assignments.map((item) => (
        <div key={item.id} className="assignment-card">
          <h3>{item.title}</h3>

          <p>Subject: {item.subject}</p>

          <p>Due Date: {item.dueDate}</p>

          <select
            value={item.status}
            onChange={(e) =>
              updateStatus(item.id, e.target.value)
            }
          >
            <option>Pending</option>
            <option>Submitted</option>
            <option>Late</option>
          </select>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default AssignmentList;
import React from "react";

function Dashboard({ assignments }) {
  const submitted = assignments.filter(
    item => item.status === "Submitted"
  ).length;

  const pending = assignments.filter(
    item => item.status === "Pending"
  ).length;

  const late = assignments.filter(
    item => item.status === "Late"
  ).length;

  return (
    <div>
      <h2>Dashboard Summary</h2>

      <p>Total Assignments: {assignments.length}</p>
      <p>Submitted: {submitted}</p>
      <p>Pending: {pending}</p>
      <p>Late: {late}</p>
    </div>
  );
}

export default Dashboard;
import React from "react";

function SubjectFilter({ assignments, setFilterSubject }) {

  const subjects = [
    "All",
    ...new Set(assignments.map(item => item.subject))
  ];

  return (
    <div>
      <h2>Filter by Subject</h2>

      <select
        onChange={(e) =>
          setFilterSubject(e.target.value)
        }
      >
        {subjects.map((subject, index) => (
          <option key={index}>
            {subject}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SubjectFilter;
import React, { useEffect, useState } from "react";
import "./StudentData.css";

const StudentData = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch student data");
        }
        return res.json();
      })
      .then((data) => {
        setStudents(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <h2 className="loading">Loading student data...</h2>;
  if (error) return <h2 className="error">{error}</h2>;

  return (
    <div className="container">
      <h1>Student Details</h1>

      <div className="card-container">
        {students.map((stu) => (
          <div className="card" key={stu.id}>
            <h3>{stu.name}</h3>
            <p><strong>Email:</strong> {stu.email}</p>
            <p><strong>City:</strong> {stu.address.city}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentData;

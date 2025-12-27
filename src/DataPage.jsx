import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function DataPage() {
  const navigate = useNavigate();
  const [records, setRecords] = useState([]);

  useEffect(() => {
    const storedData =
      JSON.parse(localStorage.getItem("records")) || [];
    setRecords(storedData);
  }, []);

  return (
    <div>
      <h2>Submitted Data</h2>

      {records.length === 0 ? (
        <p>No records found</p>
      ) : (
        <table border="1">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Mobile</th>
            </tr>
          </thead>
          <tbody>
            {records.map((item, index) => (
              <tr key={index}>
                <td>{item.name}</td>
                <td>{item.email}</td>
                <td>{item.mobile}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <br />
      <button onClick={() => navigate("/form")}>
        Back to Form
      </button>
    </div>
  );
}

export default DataPage;

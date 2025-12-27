import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function FormPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: ""
  });

  const formHandler = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const existingData =
      JSON.parse(localStorage.getItem("records")) || [];

    const updatedData = [...existingData, formData];

    localStorage.setItem("records", JSON.stringify(updatedData));

    navigate("/data");
  };

  return (
    <div>
      <h2>Login Form</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <th>Name:</th>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={formHandler}
            required
          />
        </div>

        <div>
          <th>Email:</th>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={formHandler}
            required
          />
        </div>

        <div>
          <th>Mobile:</th>
          <input
            type="tel"
            name="mobile"
            value={formData.mobile}
            onChange={formHandler}
            required
          />
        </div>
        <br/>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default FormPage;

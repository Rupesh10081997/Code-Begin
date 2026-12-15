import React, { useState } from "react";

const Employee = () => {
  const employee = {
    name: "John Doe",
    role: "Frontend Developer",
  };

  return (
    <div>
      <h3>Employee Details</h3>
      <p>Name: {employee.name}</p>
      <p>Role: {employee.role}</p>
    </div>
  );
};

const About = () => {
  const [showEmployee, setShowEmployee] = useState(false);

  const handleAboutClick = () => {
    setShowEmployee(true);
  };

  return (
    <div>
      <Employee/>
    </div>
  );
};

export default About;

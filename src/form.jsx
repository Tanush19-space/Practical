import React, { useState } from "react";

function Form() {
  const [name, setName] = useState("");

  return (
    <div>
      <input
        type="text"
        placeholder="Enter the name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <h2>Typed Name: {name}</h2>
    </div>
  );
}

export default Form;
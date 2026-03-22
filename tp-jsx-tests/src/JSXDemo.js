import React, { useState } from "react";

function JSXDemo() {
  const [name, setName] = useState("");

  return (
    <div>
      <h1 className="titre">Bonjour JSX</h1>

      <label htmlFor="champ">Entrez votre nom :</label>
      <input
        id="champ"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <p>Bonjour, {name}</p>
    </div>
  );
}

export default JSXDemo;
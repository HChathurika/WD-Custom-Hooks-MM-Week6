// App.jsx
import { useState } from "react";
import useLocalStorage from "./useLocalStorage"; // import the custom hook

const App = () => {
  // Use localStorage for name
  const [name, setName] = useLocalStorage("name", "");

  // Regular state for birthdate and height
  const [born, setBorn] = useState("");
  const [height, setHeight] = useState("");

  return (
    <div style={{ padding: "20px" }}>
      <h2>Basic Info Form (With useLocalStorage)</h2>

      <form>
        {/* NAME FIELD */}
        <div>
          Name:
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            style={{ marginLeft: "10px" }}
          />
        </div>

        <br />

        {/* BIRTHDATE FIELD */}
        <div>
          Birthdate:
          <input
            type="date"
            value={born}
            onChange={(event) => setBorn(event.target.value)}
            style={{ marginLeft: "10px" }}
          />
        </div>

        <br />

        {/* HEIGHT FIELD */}
        <div>
          Height:
          <input
            type="number"
            value={height}
            onChange={(event) => setHeight(event.target.value)}
            style={{ marginLeft: "10px" }}
          />
        </div>
      </form>

      <br />

      <div>
        <strong>Output:</strong>  
        <p>Name (saved in localStorage): {name}</p>
        <p>Birthdate: {born}</p>
        <p>Height: {height}</p>
      </div>
    </div>
  );
};

export default App;

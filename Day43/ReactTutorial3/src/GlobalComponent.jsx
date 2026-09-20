import { useContext } from "react";
import { themeContext } from "./App";

function GlobalComponent() {
  const theme = useContext(themeContext);
  return (
    <>
      <div style={{ border: "2px solid black", padding: "10px" }}>
        <h1>Global Component</h1>
        <div>Theme: {theme} </div>
      </div>
    </>
  );
}

export default GlobalComponent;

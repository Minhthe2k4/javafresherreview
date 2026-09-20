import { useContext } from "react";
import { themeContext } from "./App";

function ThemedComponent() {
  const theme = useContext(themeContext);
  return (
    <>
      <div style={{ border: "2px solid black", padding: "10px" }}>
        <h1>Themed Component</h1>
        <div>Theme: {theme} </div>
      </div>
    </>
  );
}

export default ThemedComponent;

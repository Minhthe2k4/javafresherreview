import ThemedComponent from "./ThemeComponent";

function ComponentB() {
  return (
    <>
      <div style={{ border: "2px solid black", padding: "10px" }}>
        <h1>Component C</h1>
        <ThemedComponent></ThemedComponent>
      </div>
    </>
  );
}

export default ComponentB;

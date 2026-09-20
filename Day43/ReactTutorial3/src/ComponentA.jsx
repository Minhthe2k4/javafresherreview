import ComponentB from "./ComponentB";

function ComponentA() {
  return (
    <>
      <div style={{ border: "2px solid black", padding: "10px" }}>
        <h1>Component B</h1>
        <ComponentB></ComponentB>
      </div>
    </>
  );
}

export default ComponentA;

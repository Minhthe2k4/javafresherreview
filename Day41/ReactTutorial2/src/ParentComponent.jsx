import { useState } from "react";
import MouseTracker from "./MouseTracker";

function ParentComponent() {
  const [showComponent, setShowComponent] = useState(false);

  const toggleComponent = () => {
    setShowComponent((prev) => !prev);
  };
  return (
    <div>
      <button onClick={toggleComponent}>
        {showComponent ? "Ummount tracker" : "Mount tracker"}
      </button>

      {/* If showComponent is true, then MouseTracker will be rendered */}
      {showComponent && <MouseTracker />}
    </div>
  );
}

export default ParentComponent;

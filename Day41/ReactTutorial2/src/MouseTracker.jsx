import { useState, useEffect } from "react";

function MouseTracker() {
  const [postion, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    console.log("UserEffect triggered");
    const changePosition = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", changePosition);

    return () => {
      console.log("UserEffect cleanup");
      window.removeEventListener("mousemove", changePosition);
    };
  }, []);

  return (
    <div>
      <h1>Welcome</h1>
      <p>X: {postion.x}</p>
      <p>Y: {postion.y}</p>
    </div>
  );
}

export default MouseTracker;

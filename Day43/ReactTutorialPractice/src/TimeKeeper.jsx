import { useState, useEffect } from "react";

function TimeKeeper() {
  const [minute, setMinute] = useState(0);
  const [second, setSecond] = useState(0);
  const [hour, setHour] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const handleStart = () => {
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setMinute(0);
    setSecond(0);
    setHour(0);
    setIsRunning(false);
  };

  useEffect(() => {
    if (!isRunning) return;

    const timerId = setInterval(() => {
      setSecond((prevSecond) => {
        if (prevSecond === 59) {
          setMinute((prevMinute) => {
            if (prevMinute === 59) {
              setHour((prevHour) => (prevHour === 23 ? 0 : prevHour + 1));
              return 0;
            }
            return prevMinute + 1;
          });
          return 0;
        }
        return prevSecond + 1;
      });
    }, 1000);

    return () => {
      clearInterval(timerId);
    };
  }, [isRunning]);

  return (
    <div>
      <h1>TimeKeeper</h1>
      <p>
        {hour}:{minute}:{second}
      </p>
      <button onClick={handleStart} disabled={isRunning}>
        Start
      </button>
      <button onClick={handlePause} disabled={!isRunning}>
        Pause
      </button>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}

export default TimeKeeper;

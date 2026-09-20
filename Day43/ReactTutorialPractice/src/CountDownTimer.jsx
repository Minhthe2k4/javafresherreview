import { useEffect, useState } from "react";

function CountDownTimer() {
  const [time, setTime] = useState(20);

  const [timeLeft, setTimeLeft] = useState(time);

  const [isRunning, setIsRunning] = useState(false);

  const handleTimeChange = (e) => {
    const value = Math.max(0, parseInt(e.target.value, 10) || 0);
    setTime(value);
    setTimeLeft(value);
    setIsRunning(false);
  };

  const formatTime = (totalSeconds) => {
    //.floor(): lam tron so thap phan xuong so nguyen gan nhat
    const minutes = Math.floor(totalSeconds / 60); // Lấy số phút
    const seconds = totalSeconds % 60; // Lấy số giây dư còn lại

    // Dùng padStart(2, '0') để luôn đảm bảo có đủ 2 chữ số (ví dụ: 5 -> '05')
    const formattedMinutes = String(minutes).padStart(2, "0");
    const formattedSeconds = String(seconds).padStart(2, "0");

    return `${formattedMinutes}:${formattedSeconds}`;
  };

  //UseEffect hoat dong: se hoat dong cleanup trc khi chay lai effect
  useEffect(() => {
    if (timeLeft <= 0) {
      setIsRunning(false);
      return;
    }

    if (!isRunning) return;

    const timerId = setInterval(() => {
      setTimeLeft((prevTimeLeft) => prevTimeLeft - 1);
    }, 1000);

    return () => {
      clearInterval(timerId);
    };
  }, [isRunning, timeLeft]);

  const handleStart = () => {
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setTimeLeft(time);
    setIsRunning(false);
  };

  return (
    <div>
      <h1>Count Down Timer</h1>
      <label htmlFor="time">Nhập vào số giây cần đếm ngược: </label>
      <input
        type="number"
        id="time"
        name="time"
        value={time}
        onChange={handleTimeChange}
        disabled={isRunning}
      />
      <p>Thời gian còn lại: {formatTime(timeLeft)}</p>
      {timeLeft === 0 && (
        <p style={{ color: "red", fontWeight: "bold" }}>Hết thời gian</p>
      )}
      <button onClick={handleStart} disabled={isRunning || timeLeft <= 0}>
        Bắt đầu
      </button>
      <button onClick={handlePause} disabled={!isRunning}>
        Tạm dừng
      </button>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}

export default CountDownTimer;

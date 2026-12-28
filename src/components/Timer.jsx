import TimerControls from "./TimerControls";
import TimerDisplay from "./TimerDisplay";
import { useEffect, useState } from "react";

const Timer = () => {
  const [seconds, setSeconds] = useState(0); // прошедшее время
  const [isRunning, setIsRunning] = useState(false); // запущен ли таймер

  useEffect(() => {
    if (!isRunning) return;

    const id = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(id);
  }, [isRunning]);

  const handleToggle = () => {
    setIsRunning((prev) => !prev);
  };

  const handleBack = () => {
    setSeconds((prev) => (prev >= 5 ? prev - 5 : 0));
  };

  const handleForward = () => {
    setSeconds((prev) => prev + 5);
  };

  const handleReset = () => {
    setIsRunning(false);
    setSeconds(0);
  };

  return (
    <>
      <TimerDisplay seconds={seconds} />
      <TimerControls
        isRunning={isRunning}
        onToggle={handleToggle}
        onBack={handleBack}
        onForward={handleForward}
        onReset={handleReset}
      />
    </>
  );
};

export default Timer;

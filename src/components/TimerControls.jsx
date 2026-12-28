const TimerControls = ({ isRunning, onToggle, onBack, onForward, onReset }) => {
  return (
    <>
      <button onClick={onToggle}>{isRunning ? "Стоп" : "Старт"}</button>
      <button onClick={onForward}>+5</button>
      <button onClick={onBack}>-5</button>
      <button onClick={onReset}>Сброс</button>
    </>
  );
};

export default TimerControls;

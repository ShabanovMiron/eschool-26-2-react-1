const TimerDisplay = ({ seconds }) => {
  const minutes = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const remainingSeconds = (seconds % 60).toString().padStart(2, "0");

  return (
    <p className="TimerDisplay">
      {minutes}:{remainingSeconds}
    </p>
  );
};

export default TimerDisplay;

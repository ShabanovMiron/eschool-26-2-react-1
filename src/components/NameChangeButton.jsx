const NameChangeButton = ({ onNameChange }) => {
  return (
    <button onClick={onNameChange}>
      Изменить имя
    </button>
  );
};

export default NameChangeButton;
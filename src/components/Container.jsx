import Greeting from "./Greeting";
import NameChangeButton from "./NameChangeButton";
import CardsControlled from "./CardsControlled";
import CardsUncontrolled from "./CardsUncontrolled";
import { useState } from "react";

const nameList = [
  "Вася",
  "Петя",
  "Маша",
  "Даша",
  "Саша",
  "Коля",
  "Вова",
  "Лена",
  "Ира",
  "Оля",
];

const getRandomName = (exclude = null) => {
  const pool = exclude ? nameList.filter((name) => name !== exclude) : nameList;
  const randomIndex = Math.floor(Math.random() * pool.length);
  return pool[randomIndex];
};

const Container = () => {
  const [name, setName] = useState(getRandomName);
  const [isNameChanged, setIsNameChanged] = useState(false);

  const handleNameChange = () => {
    setName(getRandomName(name));
    setIsNameChanged(true);
  };
  return (
    <div>
      <Greeting name={name} isNameChanged={isNameChanged} />
      <NameChangeButton onNameChange={handleNameChange} />
      <h2>Контроллируемый инпут</h2>
      <CardsControlled />
      <h2>Неконтроллируемый инпут</h2>
      <CardsUncontrolled />
    </div>
  );
};

export default Container;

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
      {/* <Card 
                title="Пример карточки с текстом" 
                description="Это пример карточки, в которую через children передается текст." 
                backgroundColor="#4e29e3"
            >
                <p>Текст внутри карточки</p> 
            </Card>
            <Card 
                title="Пример карточки с картинкой" 
                description="Это пример карточки, в которую через children передается картинка." 
                backgroundColor="#a89570"
            >
                <img src={reactLogo} alt="React Logo" />  
            </Card>
            <Card  
                title="Пример карточки с кнопкой" 
                description="Это пример карточки, в которую через children передается кнопка." 
                backgroundColor="#e709d0"
            >
                <button>Нажми меня, я кнопка в карточке</button> 
            </Card>
            <Card
                title="Пример карточки со списком"
                description="Это пример карточки, в которую через children передается список."
                backgroundColor="#17cc6e"
            >
                <ul>
                    <li>Элемент списка 1</li>
                    <li>Элемент списка 2</li>
                    <li>Элемент списка 3</li>
                </ul> 
            </Card>
            <Card 
                title="Пример карточки с формой" 
                description="Это пример карточки, в которую через children передается поле ввода." 
                backgroundColor="#e88b11"
            >
                <input type="text" placeholder="Введите текст" /> 
            </Card>
            <Card
                title="Пример карточки без children"
                description="Это пример карточки, которая не имеет дочерних элементов."
                backgroundColor="#d70404"
            >
            </Card> */}
    </div>
  );
};

export default Container;

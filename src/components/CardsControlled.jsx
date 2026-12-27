import { useState, useRef } from "react";
import CardList from "./CardList";
import { initialCards } from "../data/initialCards";


const CardsControlled = () => {
  const [query, setQuery] = useState(""); //Контролируемый инпут фильтра

  const filteredCards = (() => {
    const clearQuery = query.trim().toLowerCase();

    return clearQuery.length > 0
      ? initialCards.filter(
          ({ title, description }) =>
            title.toLowerCase().includes(clearQuery) ||
            description.toLowerCase().includes(clearQuery),
        )
      : initialCards;
  })();

  const inputRef = useRef(null);

  const inputFocus = () => {
    inputRef.current.focus();
  };

  const handleClearSearch = () => {
    setQuery("");
    inputFocus();
    
  };

  return (
    <div className="Search">
      <input
        type="text"
        placeholder="Поиск по карточкам"
        aria-label="Поиск по карточкам"
        value={query}
        ref={inputRef}
        onChange={(event) => {
          setQuery(event.currentTarget.value);
        }}
      />
      <button onClick={() => handleClearSearch()}>Очистить</button>
      <div className="CardList">
        <CardList cards={filteredCards} />
      </div>
    </div>
  );
};

export default CardsControlled;

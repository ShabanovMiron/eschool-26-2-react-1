import { useRef, useState } from "react";
import CardList from "./CardList";
import { initialCards } from "../data/initialCards";

const CardsUncontrolled = () => {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  const inputFocus = () => {
    inputRef.current.focus();
  };

  const handleQueryChange = () => {
    setQuery(inputRef.current.value);
  };

  const handleClearSearch = () => {
    setQuery("");
    inputRef.current.value = "";
    inputFocus();
  };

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

  return (
    <div className="Search Search--uncontrolled">
      <input
        type="text"
        placeholder="Поиск по карточкам"
        aria-label="Поиск по карточкам"
        ref={inputRef}
        onChange={handleQueryChange}
      />
      <button
        onClick={() => {
          handleClearSearch();
        }}
      >
        Очистить
      </button>
      <div className="CardList">
        <CardList cards={filteredCards} />
      </div>
    </div>
  );
};

export default CardsUncontrolled;

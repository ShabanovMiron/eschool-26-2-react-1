import { useEffect, useState } from "react";
import QuoteCard from "./QuoteCard";
import CategorySelect from "./CategorySelect";

const Quotes = () => {
  const [quote, setQuote] = useState(null);
  const [category, setCategory] = useState(null);
  const [status, setStatus] = useState("Загрузка...");
  const [requestId, setRequestId] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const getQuote = async () => {
      let url = "/api/quoteoftheday";
      try {
        if (category !== null) {
          if (category.length > 0) {
            url = `/api/randomquotes?categories=${category}`;
          } else {
            url = "/api/randomquotes";
          }
        }
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
          throw new Error("Ошибка");
        }
        const data = await response.json();
        console.log(data[0]);
        setQuote(data[0]);
        setStatus("Готово");
      } catch (error) {
        if (error.name === "AbortError") {
          return;
        }
        console.log(error.message);
        setStatus("Ошибка");
      }
    };
    getQuote();
    return () => controller.abort();
  }, [category, requestId]);

  const handleGetRandomQuote = () => {
    setRequestId((prev) => prev + 1);
    setCategory("");
    setStatus("Загрузка...");
  };

  const handleChangeCategory = (newCategory) => {
    setCategory(newCategory);
    setStatus("Загрузка...");
  };

  return (
    <>
      {status === "Готово" ? (
        <QuoteCard quote={quote} />
      ) : status === "Ошибка" ? (
        <h2>Ошибка</h2>
      ) : (
        <h2>Загрузка...</h2>
      )}
      <CategorySelect
        onCategoryChange={handleChangeCategory}
        value={category !== null ? category : ""}
      />
      <button
        onClick={()=>handleGetRandomQuote()}
      >
        Случайная цитата
    </button>
    </>
  );
};

export default Quotes;

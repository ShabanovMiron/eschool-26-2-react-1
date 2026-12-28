//import { useState } from 'react'
import "./App.css";
import Header from "./components/Header";
import Container from "./components/Container";
import BookOrder from "./components/BookOrder";
import CardsControlled from "./components/CardsControlled";
import CardsUncontrolled from "./components/CardsUncontrolled";
import Timer from "./components/Timer";
import Quotes from "./components/Quotes";

function App() {
  return (
    <div className="App">
      <Header />
      <Container />
      <BookOrder />
      <section>
        <h2>Контроллируемый инпут</h2>
        <CardsControlled />
      </section>
      <section>
        <h2>Неконтроллируемый инпут</h2>
        <CardsUncontrolled />
      </section>
      <section className="Timer">
        <h2>Таймер</h2>
        <Timer />
      </section>
      <section className="Quotes">
        <h2>Цитаты</h2>
        <Quotes />
      </section>
    </div>
  );
}

export default App;

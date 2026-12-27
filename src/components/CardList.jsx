import Card from "./Card";

const CardList = ({ cards }) => {
  return (
    <>
      {cards.length === 0 ? (
        <p>Ничего не найдено</p>
      ) : (
        cards.map((card) => {
          return (
            <Card
              key={card.id}
              title={card.title}
              description={card.description}
            />
          );
        })
      )}
    </>
  );
};

export default CardList;

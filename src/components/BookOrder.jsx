import { useState } from 'react';
import BookCard from './BookCard';
import DeliveryOptions from './DeliveryOptions'
import GiftSection from './GiftSections'
import OrderSummary from './OrderSummary'

const initialBooks = [
  { id: 1, title: 'Дюна', author: 'Фрэнк Герберт', price: 900, qty: 0, type: 'paper', cover: 'soft' },
  { id: 2, title: 'Мастер и Маргарита', author: 'Михаил Булгаков', price: 400, qty: 0, type: 'ebook' },
  { id: 3, title: 'Атомные привычки', author: 'Джеймс Клир', price: 650, qty: 0, type: 'paper', cover: 'soft' },
];

const initialDelivery = {
  method: 'pickup', point: '', address: '', giftWrap: false
}

const initialGift = {
  isGift: false, giftNote: ''
}



const BookOrder = () => {
  const [books, setBooks] = useState(initialBooks);
  const [delivery, setDelivery] = useState(initialDelivery)
  const [isGift, setIsGift] = useState(initialGift);
  const [sent, setSent] = useState(false);

 
  const booksCount = books.reduce((totalBooks, book) => totalBooks + book.qty, 0)
  const booksTotalPrice = books.reduce((totalPrice, book) => {
    const currentBookPrice = book.qty * book.price
      if (book.type === 'paper' && book.cover === 'hard'){
        return totalPrice + currentBookPrice + (200 * book.qty)
      }
    return totalPrice + currentBookPrice 
  },0)
  const total = (delivery.giftWrap === true) ? (100 + booksTotalPrice) : booksTotalPrice
  

  const handleBookChange = (bookChanges) => {
      setBooks(books.map(book => book.id === bookChanges.id 
        ? { ...book, ...bookChanges  } 
        : book))
      setSent(false)
  }

  const handleDelivery = (deliveryChanges) => {
    setDelivery((delivery) => {
      return {...delivery, ...deliveryChanges}
    })
    setSent(false)
  } 

  const handleGiftChange = (giftChanges) => {
      setIsGift({...isGift, ...giftChanges})
      setSent(false)
  }

  const handleSetSent = (sentChanges) => {
    setSent(sentChanges)
  }
  
  const handleResetOrder = () => {
    setBooks(initialBooks)
    setDelivery(initialDelivery)
    setIsGift(initialGift)
    setSent(false)
  }

  const order = {
    books,
    delivery,
    isGift,
    total
  }
  
  return (
    <div>
        <h2>Заказ книг</h2>
        <div className="Books">
          {books.map(book => (
              <BookCard
                key={book.id}
                book={book}
                onBookChange={handleBookChange}
              />
          ))}
        </div>
        <DeliveryOptions 
          delivery={delivery} 
          onDeliveryChange={handleDelivery} 
        />
        <GiftSection 
          isGift={isGift.isGift} 
          giftNote={isGift.giftNote} 
          onGiftChange={handleGiftChange} 
        />
        <OrderSummary 
          booksCount={booksCount} 
          total={total} 
        />
        <button
          disabled={booksCount < 1}
          onClick={() => handleSetSent(true)}
        >
            Оформить заказ
        </button>

        <button
          onClick={()=> handleResetOrder()}
        >
            Сбросить
        </button>
        <h2>Итоговый заказ</h2>
        {
          sent === true ? (
            <pre>{JSON.stringify(order, null, 2)}</pre>
          ) : null
        }
    </div>
  )
}

export default BookOrder
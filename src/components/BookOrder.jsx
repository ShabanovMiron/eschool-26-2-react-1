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
  method: 'pickup', point: 'ул.Такая-то 1', address: '', giftWrap: false
}



const BookOrder = () => {
  const [books, setBooks] = useState(initialBooks);
  const [delivery, setDelivery] = useState(initialDelivery)
  const [isGift, setIsGift] = useState({isGift: false, giftNote: ''});
  const [sent, setSent] = useState(false);

 
  const booksCount = null
  const total = null;
  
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

  
  return (
    <div>
        {books.map(book => (
            <BookCard 
              book={book} 
              onBookChange={handleBookChange} 
            />
        ))}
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
    </div>
  )
}

export default BookOrder
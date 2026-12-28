
const BookCard = ({book, onBookChange}) => {
    
    return (
        <div className="BookCard">
            <div>
                <h2>Информация о книге</h2>
                <h3>{book.author}</h3>
                <h3>{book.price}</h3>
                <h3>{book.title}</h3>
            </div>
            <div>
                <h2>Выберите кол-во книг</h2>
                <button 
                    onClick={() =>{
                        if (book.qty > 0){
                            onBookChange({id: book.id, qty: book.qty - 1})
                        }
                    }}
                >
                    -
                </button>
                <p>Кол-во: {book.qty}</p>
                <button 
                    onClick={() =>{
                        onBookChange({id: book.id, qty: book.qty + 1})
                    }}
                >
                    +
                </button>
            </div>
            <div>
                <h2>Выберите тип книги</h2>
                <button
                    disabled={book.type === 'ebook'}
                    value={'ebook'}
                    onClick={(event) => {
                        onBookChange({id: book.id, type:event.currentTarget.value})
                    }}
                >
                    Электронная
                </button>
                <button
                    disabled={book.type === 'paper'}
                    value={'paper'}
                    onClick={(event) => {
                        onBookChange({id: book.id, type:event.currentTarget.value})
                    }}
                >
                    Бумажная
                </button>
            </div>
            {book.type === 'paper' ? 
            <>
                <h2>Выберите тип обложки</h2>
                <button
                    value={'soft'}
                    disabled={book.cover === 'soft'}
                    onClick={(event) => {
                        onBookChange({id:book.id, cover:event.currentTarget.value})
                    }}
                >
                    Мягкая обложка
                </button> 
                <button
                    value={'hard'}
                    disabled={book.cover === 'hard'}
                    onClick={(event) => {
                        onBookChange({id:book.id, cover:event.currentTarget.value})
                    }}
                >
                    Жесткая обложка
                </button>
            </> 
            : null}
        </div>
    )
}

export default BookCard
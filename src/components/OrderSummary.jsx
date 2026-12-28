const OrderSummary = ({booksCount, total}) => {
    
    return (
        <div className="OrderSummary">
            <h2>Итого</h2>
            <p>Количество кинг: {booksCount}</p>
            <p>Сумма заказа: {total}</p>
        </div>
    )
}

export default OrderSummary
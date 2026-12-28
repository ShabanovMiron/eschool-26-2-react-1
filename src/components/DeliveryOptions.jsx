const DeliveryOptions = ({delivery, onDeliveryChange}) => {
    
    return (
        <div className="DeliveryOptions">
            <h1>Выберите способ доставки</h1>
            <select
                value={delivery.method}
                onChange={(event) => {
                    onDeliveryChange({method: event.currentTarget.value})
                }}
            >
              <option value={'pickup'}>Самовывоз</option>
              <option value={'courier'}>Курьер</option>
            </select>
            {
                delivery.method === 'pickup' ? (
                    <select
                        value={delivery.point}
                        onChange={(event) => {
                            onDeliveryChange({point: event.currentTarget.value})
                        }}
                    >
                        <option value={'ул. Ленина 12'}>ул. Ленина 12</option>
                        <option value={'ул. Руспублики 92'}>ул. Руспублики 92</option>
                        <option value={'ул. Широтная 37'}>ул. Широтная 37</option>
                    </select> 
                ) : (
                    <>
                        <input 
                            type="text"
                            placeholder="Введите адрес"
                            value={delivery.address}
                            onChange={(event) =>{
                                onDeliveryChange({address: event.currentTarget.value})
                            }}
                        />
                        <input 
                            id="DeliveryOptions" type="checkbox"
                            checked={delivery.giftWrap}
                            onChange={(event) => {
                                onDeliveryChange({giftWrap: event.currentTarget.checked})
                            }}
                        />
                        <label htmlFor="DeliveryOptions">Подарочная упаковка</label>
                    </> 
                )
            }
        </div>
    )
}

export default DeliveryOptions
const GiftSection = ({isGift, giftNote, onGiftChange}) =>{

    return (
        <div className="GiftSection">
            <input id="GiftSections" type="checkbox"
                checked={isGift}
                onChange={(event) => {
                    onGiftChange({isGift: event.currentTarget.checked})
                }}
            />
            <label htmlFor="GiftSections">Это подарок</label>
            {
                isGift === true ? (
                    <input type="text"
                        placeholder="Текст для открытки"
                        value={giftNote}
                        onChange={(event) => {
                            onGiftChange({giftNote: event.currentTarget.value})
                        }}
                    />
                ) : null
            }
        </div>
    )
}

export default GiftSection
const GiftSection = ({isGift, giftNote, onGiftChange}) =>{

    return (
        <div className="GiftSection">
            <input type="checkbox"
                checked={isGift}
                onChange={(event) => {
                    onGiftChange({isGift: event.currentTarget.checked})
                }}
            />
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
const Greeting = ({ name, isNameChanged }) => {
    return (
        isNameChanged ? (
            <h2>Привет, у тебя поменялось имя, теперь ты {name}!</h2>
        ) : (
            <h2>Привет, {name}!</h2>
        )
    )
}

export default Greeting
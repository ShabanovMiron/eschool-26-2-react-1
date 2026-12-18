const Card = ({children, title, description, backgroundColor}) => {
    return (
        <div className="card" style={{ backgroundColor }}>
            <h2>{title}</h2>
            <p>{description}</p>
            {children}
        </div>
    )
}

export default Card
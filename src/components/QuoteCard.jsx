const QuoteCard = ({quote}) => {

    return(
        <figure className="QuoteCard">
            <blockquote>{quote.quote}</blockquote>
            <figcaption>{quote.author}</figcaption>
        </figure>
    )
}

export default QuoteCard

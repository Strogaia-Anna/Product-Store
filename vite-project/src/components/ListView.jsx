import '../css/ListView.css'

export const ListView = (props) => {
    const { cards } = props;
    
    return (
        <div className='cards'>
            {cards.map((card) => (
                <div className="ShopCard">
                    <img src={card.img}></img>
                    <p className="name">{card.name.toUpperCase()}</p>
                    <p className='color'>{card.color}</p>
                    <p className="price">${card.price}</p>
                    <button className="priceBtn">ADD TO CART</button>
                </div>
            ))}
        </div>
    )
}
import '../css/CardsView.css'

export const CardsView = (props) => {
    const { cards } = props;

    return (
        <div className="cards">
            {cards.map((card) => (
                <div className="ShopCard" style={{background: `url('${card.img}')`}}>
                    <p className="name">{card.name.toUpperCase()}</p>
                    <p className="color">{card.color}</p>
                    <div className="price">
                        <p>${card.price}</p>
                        <button>ADD TO CART</button>
                    </div>
                    
                </div>
            ))}
        </div>
    )
}
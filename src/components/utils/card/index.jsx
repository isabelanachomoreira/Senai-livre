import './style.css'

export const Card = ({image, descImage, title, price}) => {
    return(
        <div className="card-products">
            <img src={image} alt={descImage} />
            <h3>{title}</h3>
            <p>R${price}</p>
        </div>


    )
}
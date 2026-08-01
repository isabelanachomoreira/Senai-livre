export const Card = ({title, description, price}) => {
    return(
        <div>
            <h2>{title}</h2>
            <p>{description}</p>
            <p>R${price}</p>
        </div>
        
    )

}
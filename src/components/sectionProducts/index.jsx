import {Card} from "../utils/card"
import './style.css'
import Illustration from "../../assets/fone-gatin.png"
import { useEffect, useState } from "react"
import axios from "axios"


export const SectionProducts = () => {

  const [products, setProducts] = useState([])

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products")
      .then(res => {
        setProducts(res.data)

      })
      .catch()

  }, [] )


    return(
        <section className="section-products">

            <h2>Nossos <span>Produtos</span></h2>

            <div className="container-products">

                {products.map((product) => (
                    <Card 
                        image={product.image}
                        descImage={product.title}
                        title={product.tile}
                        price={product.price}
                        key={product.id}
                    />

                ))}

                <Card 
                    image={Illustration} 
                    descImage="Fone gatinha" 
                    title="Foninho de safada" 
                    price="100"/>

            </div>
        </section>

    )

}
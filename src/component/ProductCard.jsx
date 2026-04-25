

import React from 'react'
import { Link } from 'react-router-dom'
import { useContext } from "react";


const ProductCard = ({product}) => {
    console.log(product)
    
  return (
<div className="card" style={{border:  "1px solid #ccc",padding:"10px",width:"200" }}>
    <img src={product.image}width="100px" />
    <h3>{product.name}</h3>
    <p><strong>₹{product.price}</strong></p>
    <p>{product.description}</p>
    <p>{product.category}</p>

    <div className="card-actions">
    <Link to={`/products/${product.id}`}>View Details</Link>
    
    <button onClick={()=>addToCart(product)}>addto cart</button>
    <button onClick={() => deleteProduct(product.id)}>Delete</button>
    </div>

</div>
 )
}

export default ProductCard
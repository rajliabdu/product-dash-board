

import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { CartContext } from "../context/CartContext";

import axios from "axios";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  const [product, setProduct] = useState(null);
   const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");


   useEffect(() => {
       fetchProducts()
        }, [id]);
   
       const fetchProducts =async()=>{
         setLoading(true)
         setError(null)
   
         try
         {
         const res=await axios.get(`http://localhost:300/products/${id}`) 
           setProduct(res.data)
            console.log(res.data);
          
           
       
       }
       
       catch(err){
   setError('unable to fetch products')
   console.log(error);
     }
   finally{
     setLoading(false)//stop loading
    }
  }

if (loading) return <h3>Loading....</h3>
    if (error) return <h3>{ error }</h3>
  if (!product) return null;

  return (
    <div className="card" style={{border:  "1px solid #ccc",padding:"10px",width:"200"}} >
      <img src={product.image} width="200" />
      <h1>{product.title}</h1>
     <p><strong>₹{product.price}</strong></p>
      <p>₹{product.desc}</p>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
}

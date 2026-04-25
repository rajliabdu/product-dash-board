

import { useEffect, useState } from "react";


import axios from "axios";
import ProductCard from "../component/ProductCard";

 const Product = ()=> {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  

  useEffect(() => {
    fetchProducts()
     }, []);

    const fetchProducts =async()=>{
      setLoading(true)
      setError(null)

      try
      {
      const res=await axios.get('http://localhost:3001/products') 
        setProducts(res.data)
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
    
  return (
    
    <div style={{ display: "flex", gap: "20px",flexWrap:"wrap" }}>
      <div style={{width:"100px",margin:"auto",padding:"50px"}}>
      <h1 style={{textAlign:"center", margin:"auto"}}>Product list</h1>
      </div>
      
        {products.map((item)=>(
          <ProductCard  key={item.id} product ={item}/>
        ))}
      
      
  </div>

  )
}
export default Product

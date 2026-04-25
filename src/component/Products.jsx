
// import React, { useEffect, useState } from 'react'

// const Products = () => {
//     const [data ,setData] =useState([]);
//     const [loading, setLoading] =useState(true)
//     useEffect (() =>{
//         fetch("https://jsonplaceholder.typicode.com/posts")
//     .then((res)=>res.json())
//     .then((json)=>{
//         setData(json);
//         setLoading(false);
//     })
//     .catch((err)=>{
//         console.error(err);
//         setLoading(false);
        
//     })
    
//     },[]);
//     console.log(data);
    
//     if (loading) return <h>Loading..</h>
//   return (
//     <div>
//         <h2> Products List</h2>
//         {data.slice (0,5).map((item)=>(

//       <div key = {item.id}>
//         <h4>{item.title}</h4>
//         <p>{item.body }</p>


//       </div>

//         )) }

        

        
      
        
//         </div>
//   )
// }

// export default Products



import { useContext } from 'react'
import {Link} from "react-router-dom"

const NavBar = () => {
   
   
  return (
    <div>
        <nav style={{textAlign: "end",background: "#a7b992 ", padding: "20px", marginBottom:"20px",gap:"20px"}}>
           <h2>Shop Cart</h2>
        <Link to='/' style={{ color: "black", marginRight: "20px", textDecoration: "none" }}>Home</Link>
        
        <Link to='/product'style={{ color: "black", marginRight: "20px", textDecoration: "none" }}>Products</Link>
        
         
           </nav> 
    
        </div>
  )
}

export default NavBar
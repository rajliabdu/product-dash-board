import { useContext } from "react";
import { Link } from "react-router-dom";


function Home() {
    

    return(
        <div className="container">
            <h1>Product Management Dashboard</h1>

            


            <div className="box">
                <Link to="/product">
                    <button>View product</button>
                </Link>

                <Link to="/add-product">
                    <button>Add Product</button>
                </Link>
            </div>
        </div>
    );
}

export default Home
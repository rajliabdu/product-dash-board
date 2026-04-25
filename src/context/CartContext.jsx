
import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const CartContext = createContext();

export default function CartProvider({ children }) {
  const [cart, setCart] = useState(()=>{
    const savedCart=localStorage.getItem("cart");
    return savedCart ?JSON.parse(savedCart):[];
  });

  // Load cart
  useEffect(() => {
    axios.get("/cart").then(res => setCart(res.data));
  }, []);

  // Add to cart
  const addToCart =  (product) => {
    const exist = cart.find(item => item.id === product.id);

    if (exist) {
        const updatedCart = cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      setCart(updatedCart);
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
    alert("Item added to cart successfully ✅");
  };
//       updateQty(product.id, exist.qty + 1);
//     } else {
//       const newItem = {
//         id: Date.now(),
//         productId: product.id,
//         title: product.title,
//         price: product.price,
//         qty: 1
//       };

//       await api.post("/cart", newItem);
//       setCart(prev => [...prev, newItem]);
//     }
//   };

//   // Update quantity
//   const updateQty = async (productId, qty) => {
//     const item = cart.find(i => i.productId === productId);
//     if (!item || qty < 1) return;

//     await axios.patch(/cart/${item.id}, { qty });

//     setCart(prev =>
//       prev.map(i =>
//         i.productId === productId ? { ...i, qty } : i
//       )
//     );
//   };

  // Remove
  const removeFromCart = (id) => {
    const updateCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);

}
function increaseQty(id) {
    const updatedCart = cart.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    setCart(updatedCart);
  }

  function decreaseQty(id) {
    const updatedCart = cart
      .map((item) =>
        item.id === id ? { ...item, quantity: item.quantity - 1 } : item
      )
      .filter((item) => item.quantity > 0);

    setCart(updatedCart);
  }

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart,increaseQty,
        decreaseQty, }}>
      {children}
    </CartContext.Provider>
  );
}
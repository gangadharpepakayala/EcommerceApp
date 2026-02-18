import { useContext, createContext, useReducer, useEffect } from "react";
import { cartReducer } from "../reducers/cartReducer";
const CartContext = createContext();
const CartProvider = ({ children }) => {

    const initialState = {
        cart: JSON.parse(localStorage.getItem("cart")) || [],
        wishlist: JSON.parse(localStorage.getItem("wishlist")) || []
    }
    const [{ cart, wishlist }, cartDispatch] = useReducer(cartReducer, initialState)

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart))
    }, [cart])

    useEffect(() => {
        localStorage.setItem("wishlist", JSON.stringify(wishlist))
    }, [wishlist])

    return (
        <CartContext.Provider value={{ cart, wishlist, cartDispatch }}>
            {children}
        </CartContext.Provider>
    )
}

const useCart = () => useContext(CartContext);
export { useCart, CartProvider };

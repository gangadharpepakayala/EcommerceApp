import React from "react";
import NavBar from "../../components/NavBar";
import CartCard from "../../components/CartCard";
import { useCart } from "../../context/cartContext";
import TotalPriceCard from "../../components/TotalPriceCard";
import BackButton from "../../components/BackButton";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const { cart } = useCart();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FAF3E1] pb-20">
      <NavBar />
      <div className="container mx-auto px-4 py-8">
        <BackButton />
        <h1 className="text-3xl font-bold text-gray-900 mb-8">My Shopping Cart</h1>

        {cart?.length > 0 ? (
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            <div className="flex-grow w-full">
              {cart.map((product) => (
                <CartCard key={product.id} product={product} />
              ))}
            </div>
            <div className="w-full lg:w-auto flex-shrink-0">
              <TotalPriceCard />
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl shadow-sm border border-gray-100">
            <div className="w-48 h-48 bg-gray-50 rounded-full flex items-center justify-center mb-6">
              <span className="material-icons-outlined text-6xl text-gray-300">shopping_cart</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
            <p className="text-gray-500 mb-8 text-center max-w-sm">Looks like you haven't added anything to your cart yet.</p>
            <button
              onClick={() => navigate('/')}
              className="px-8 py-3 bg-[#222222] text-white font-semibold rounded-xl hover:bg-black transition-colors shadow-lg shadow-gray-400"
            >
              Start Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;

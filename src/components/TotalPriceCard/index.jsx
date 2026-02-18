import React from "react";
import { useCart } from "../../context/cartContext";

const TotalPriceCard = () => {
  const { cart } = useCart();

  const price = cart.reduce((acc, curr) => acc + (curr.price * curr.quantity), 0);
  const totalItems = cart.reduce((acc, curr) => acc + curr.quantity, 0);
  const deliveryCharges = price > 0 ? 5 : 0;
  const totalAmount = price + deliveryCharges;

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 w-full lg:w-96 h-fit sticky top-24">
      <h2 className="text-xl font-bold text-gray-800 mb-6 border-b border-gray-100 pb-4">
        Order Summary
      </h2>

      <div className="space-y-4 mb-6">
        <div className="flex justify-between text-gray-600">
          <span>Price ({totalItems} items)</span>
          <span className="font-medium">${price.toFixed(2)}</span>
        </div>

        <div className="flex justify-between text-gray-600">
          <span>Delivery Charges</span>
          <span className="font-medium text-green-600">{deliveryCharges === 0 ? 'Free' : `$${deliveryCharges}`}</span>
        </div>
      </div>

      <div className="flex justify-between items-center text-xl font-bold text-gray-900 border-t border-gray-100 pt-6 mb-8">
        <span>Total Amount</span>
        <span>${totalAmount.toFixed(2)}</span>
      </div>

      <button className="w-full bg-black text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition-colors shadow-lg shadow-gray-200">
        Checkout Now
      </button>

      <p className="text-xs text-center text-gray-400 mt-4">Safe and secure payments. 100% authentic products.</p>
    </div>
  );
};

export default TotalPriceCard;

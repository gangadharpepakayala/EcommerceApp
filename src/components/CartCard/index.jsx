import React from "react";
import { useCart } from "../../context/cartContext";

const CartCard = ({ product }) => {
  const { cartDispatch } = useCart();

  const handleRemove = () => {
    cartDispatch({
      type: "Remove_From_Cart",
      payload: { product },
    });
  };

  const handleIncrease = () => {
    cartDispatch({
      type: "Increase_Quantity",
      payload: { product },
    });
  };

  const handleDecrease = () => {
    cartDispatch({
      type: "Decrease_Quantity",
      payload: { product },
    });
  };

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300 w-full mb-4">
      <div className="w-full sm:w-32 h-32 flex-shrink-0 bg-gray-50 rounded-xl p-4 flex items-center justify-center">
        <img
          className="w-full h-full object-contain mix-blend-multiply"
          src={product.thumbnail || product.image}
          alt={product.title}
        />
      </div>

      <div className="flex-grow flex flex-col gap-2 w-full text-center sm:text-left">
        <h3 className="text-lg font-bold text-gray-800 line-clamp-1" title={product.title}>
          {product.title}
        </h3>
        <p className="text-sm text-[#222222] font-medium uppercase tracking-wider">{product.category}</p>
        <div className="flex items-center justify-center sm:justify-start gap-4 mt-1">
          <span className="text-2xl font-bold text-gray-900">${product.price}</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
          <button
            onClick={handleDecrease}
            className="w-8 h-8 flex items-center justify-center bg-gray-50 hover:bg-gray-100 text-gray-600 transition-colors"
          >
            <span className="material-icons-outlined text-sm">remove</span>
          </button>
          <div className="w-10 h-8 flex items-center justify-center font-medium text-gray-700 bg-white border-x border-gray-200">
            {product.quantity}
          </div>
          <button
            onClick={handleIncrease}
            className="w-8 h-8 flex items-center justify-center bg-gray-50 hover:bg-gray-100 text-gray-600 transition-colors"
          >
            <span className="material-icons-outlined text-sm">add</span>
          </button>
        </div>
      </div>

      <div className="flex sm:flex-col gap-2 w-full sm:w-auto mt-4 sm:mt-0">
        <button
          onClick={handleRemove}
          className="p-2 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition-colors"
          title="Remove from cart"
        >
          <span className="material-icons-outlined">delete_outline</span>
        </button>
      </div>
    </div>
  );
};

export default CartCard;

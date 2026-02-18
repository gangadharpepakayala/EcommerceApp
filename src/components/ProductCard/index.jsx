import React from "react";
import { useCart } from "../../context/cartContext";
import { findProductsCArt } from "../../util/findProducts";
import { useNavigate } from "react-router-dom";


const ProductCard = ({ product }) => {
  const { cart, wishlist, cartDispatch } = useCart();
  const navigate = useNavigate();
  const isProductFound = findProductsCArt(cart, product.id);
  const isWishlistFound = findProductsCArt(wishlist, product.id);

  const onNavigateToDetails = () => {
    navigate(`/product/${product.id}`);
  };

  const onAddCart = (product) => {
    !isProductFound
      ? cartDispatch({
        type: "Add_To_Cart",
        payload: { product },
      })
      : navigate("/cart");
  };

  const onToggleWishlist = (e) => {
    e.stopPropagation();
    if (isWishlistFound) {
      cartDispatch({
        type: "Remove_From_Wishlist",
        payload: { product },
      });
    } else {
      cartDispatch({
        type: "Add_To_Wishlist",
        payload: { product },
      });
    }
  };

  return (
    <div className="group w-full max-w-sm h-[470px] bg-white rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-gray-200 transition-all duration-300 overflow-hidden flex flex-col border border-gray-100 relative">
      <div
        onClick={onNavigateToDetails}
        className="relative h-64 bg-gray-50 p-6 flex items-center justify-center overflow-hidden cursor-pointer"
      >
        <img
          src={product.thumbnail || product.image}
          alt={product.title}
          className="h-full w-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110"
        />
        <button
          onClick={onToggleWishlist}
          className={`absolute top-4 right-4 p-2 rounded-full bg-white shadow-md transition-all duration-300 translate-y-2 opacity-0 flex items-center justify-center border-none cursor-pointer text-gray-400 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-red-50 hover:text-red-500 ${isWishlistFound ? "text-red-500 opacity-100 translate-y-0" : ""}`}
        >
          <span className="material-icons-outlined text-xl">
            {isWishlistFound ? "favorite" : "favorite_border"}
          </span>
        </button>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h2
          onClick={onNavigateToDetails}
          className="font-semibold text-gray-800 text-lg leading-tight mb-2 line-clamp-2 overflow-hidden cursor-pointer transition-colors duration-200 group-hover:text-[#222222]"
          title={product.title}
        >
          {product.title}
        </h2>

        {/* Rating Section */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="material-icons-outlined text-sm">
                {i < Math.round(product.rating || 0) ? 'star' : 'star_border'}
              </span>
            ))}
          </div>
          <span className="text-xs text-gray-400">({product.rating || 0})</span>
        </div>

        <div className="mt-auto flex items-end justify-between">
          <div className="flex flex-col">
            <span className="text-xs text-gray-500 font-medium mb-1">Price</span>
            <span className="text-2xl font-bold text-gray-900">${product.price}</span>
          </div>

          <button
            onClick={() => onAddCart(product)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 cursor-pointer border-none active:scale-95 ${isProductFound ? 'bg-green-50 text-green-700 border border-green-200 hover:bg-green-100' : 'bg-[#222222] text-white shadow-md hover:bg-black hover:shadow-lg'}`}
          >
            <span className="material-icons-outlined text-[18px]">
              {isProductFound ? 'shopping_cart_checkout' : 'add_shopping_cart'}
            </span>
            <span className="text-sm">{isProductFound ? 'Go to Cart' : 'Add'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

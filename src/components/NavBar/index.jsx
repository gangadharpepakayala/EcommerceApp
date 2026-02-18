import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/cartContext";

const NavBar = () => {
  const navigate = useNavigate();
  const { cart, wishlist } = useCart();
  const [searchQuery, setSearchQuery] = useState("");

  const gotoHome = () => {
    navigate("/");
    setSearchQuery(""); // Optional: clear search on logo click
  };

  const handleSearch = (e) => {
    if (e.key === 'Enter') {
      if (searchQuery.trim()) {
        navigate(`/?search=${encodeURIComponent(searchQuery)}`);
      } else {
        navigate('/');
      }
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md border-b border-gray-200 mb-6">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between gap-8">

          {/* Logo Section */}
          <div
            onClick={gotoHome}
            className="flex items-center gap-2 cursor-pointer group flex-shrink-0"
          >
            <div className="w-10 h-10 bg-[#222222] rounded-xl flex items-center justify-center text-white shadow-lg shadow-gray-400 group-hover:scale-105 transition-transform duration-300">
              <span className="material-icons-outlined text-2xl">shopping_bag</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight group-hover:text-[#222222] transition-colors">
              eShop
            </h1>
          </div>

          {/* Search Bar Section */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-auto">
            <div className="relative w-full group">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearch}
                placeholder="Search for products, brands and more..."
                className="w-full bg-gray-100 text-gray-800 py-3 pl-12 pr-4 rounded-xl border border-gray-300 focus:outline-none focus:border-[#222222] focus:bg-white focus:ring-4 focus:ring-gray-100 transition-all duration-300"
              />
              <span className="material-icons-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-[#222222] transition-colors">
                search
              </span>
            </div>
          </div>

          {/* Icons Section */}
          <div className="flex items-center gap-2 md:gap-4 flex-shrink-0">
            {/* Wishlist */}
            <button
              onClick={() => navigate('/wishlist')}
              className="relative p-3 rounded-xl hover:bg-gray-100 text-gray-700 hover:text-red-500 transition-all duration-300 group"
              title="Wishlist"
            >
              <span className="material-icons-outlined text-[26px] group-hover:scale-110 transition-transform">favorite_border</span>
              {wishlist?.length > 0 && (
                <span className="absolute top-2 right-2 flex h-4 w-4">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 text-white text-[10px] items-center justify-center font-bold">
                    {wishlist.length}
                  </span>
                </span>
              )}
            </button>

            {/* Cart */}
            <button
              onClick={() => navigate('/cart')}
              className="relative p-3 rounded-xl hover:bg-gray-100 text-gray-700 hover:text-[#222222] transition-all duration-300 group"
              title="Cart"
            >
              <span className="material-icons-outlined text-[26px] group-hover:scale-110 transition-transform">shopping_cart</span>
              {cart?.length > 0 && (
                <span className="absolute top-2 right-2 flex h-4 w-4">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gray-800 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-[#222222] text-white text-[10px] items-center justify-center font-bold">
                    {cart.length}
                  </span>
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;

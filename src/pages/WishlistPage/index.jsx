import React from "react";
import NavBar from "../../components/NavBar";
import ProductCard from "../../components/ProductCard";
import { useCart } from "../../context/cartContext";
import { useNavigate } from "react-router-dom";
import BackButton from "../../components/BackButton";

const WishlistPage = () => {
    const { wishlist } = useCart();
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-[#FAF3E1] pb-20">
            <NavBar />
            <div className="container mx-auto px-4 py-8">
                <BackButton />
                <h1 className="text-3xl font-bold text-gray-900 mb-8">My Wishlist</h1>

                {wishlist?.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {wishlist.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl shadow-sm border border-gray-100">
                        <div className="w-48 h-48 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                            <span className="material-icons-outlined text-6xl text-gray-300">favorite_border</span>
                        </div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">Your wishlist is empty</h2>
                        <p className="text-gray-500 mb-8 text-center max-w-sm">Save items you love to your wishlist and review them later.</p>
                        <button
                            onClick={() => navigate('/')}
                            className="px-8 py-3 bg-[#222222] text-white font-semibold rounded-xl hover:bg-black transition-colors shadow-lg shadow-gray-400"
                        >
                            Explore Products
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default WishlistPage;

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductById } from "../../api/getProductById";
import NavBar from "../../components/NavBar";
import { useCart } from "../../context/cartContext";
import { findProductsCArt } from "../../util/findProducts";
import BackButton from "../../components/BackButton";


const ProductDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState(null);
    const { cart, wishlist, cartDispatch } = useCart();

    // Check if product is already in cart
    const isProductFound = product ? findProductsCArt(cart, product.id) : false;
    const isWishlistFound = product ? findProductsCArt(wishlist, product.id) : false;

    useEffect(() => {
        const fetchProduct = async () => {
            setLoading(true);
            try {
                const data = await getProductById(id);
                setProduct(data);
                if (data && (data.images?.length > 0 || data.thumbnail)) {
                    setSelectedImage(data.images?.[0] || data.thumbnail);
                }
            } catch (error) {
                console.error("Failed to fetch product", error);
            }
            setLoading(false);
        };
        fetchProduct();
    }, [id]);

    const onAddCart = () => {
        if (!product) return;

        !isProductFound
            ? cartDispatch({
                type: "Add_To_Cart",
                payload: { product },
            })
            : navigate("/cart");
    };

    const onToggleWishlist = () => {
        if (!product) return;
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

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex flex-col">
                <NavBar />
                <div className="flex-grow flex items-center justify-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#222222]"></div>
                </div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-screen bg-gray-50 flex flex-col">
                <NavBar />
                <div className="flex-grow flex items-center justify-center">
                    <p>Product not found</p>
                </div>
            </div>
        );
    }

    // Helper to format date
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const discountedPrice = product.discountPercentage
        ? (product.price * (1 - product.discountPercentage / 100)).toFixed(2)
        : null;

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <NavBar />
            <div className="max-w-[1600px] mx-auto p-2 md:p-6 font-sans flex-grow w-full">
                <div className="py-2">
                    <BackButton />
                </div>

                <div className="bg-white rounded-3xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] overflow-hidden mb-12 border border-black/5">
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                        {/* Left Column: Image Gallery */}
                        <div className="p-6 bg-white flex flex-col items-center justify-center border-b border-gray-100 lg:p-12 lg:border-b-0 lg:border-r">
                            <div className="relative w-full aspect-square max-h-[500px] flex items-center justify-center mb-8 group">
                                <img
                                    src={selectedImage || product.thumbnail}
                                    alt={product.title}
                                    className="max-w-full max-h-full object-contain transition-transform duration-300 mix-blend-multiply hover:scale-105"
                                />
                                {product.discountPercentage && (
                                    <span className="absolute top-0 left-0 bg-red-500 text-white px-4 py-2 rounded-full font-bold text-sm shadow-md">
                                        -{product.discountPercentage}%
                                    </span>
                                )}

                                {product.images?.length > 1 && (
                                    <>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                const currentIndex = product.images.indexOf(selectedImage || product.thumbnail);
                                                const prevIndex = currentIndex === 0 ? product.images.length - 1 : currentIndex - 1;
                                                setSelectedImage(product.images[prevIndex]);
                                            }}
                                            className="absolute top-1/2 -translate-y-1/2 left-4 bg-white/80 border-none w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200 shadow-md text-[#222222] hover:bg-white hover:scale-110 opacity-100 md:opacity-0 md:group-hover:opacity-100"
                                        >
                                            <span className="material-icons-outlined">chevron_left</span>
                                        </button>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                const currentIndex = product.images.indexOf(selectedImage || product.thumbnail);
                                                const nextIndex = currentIndex === product.images.length - 1 ? 0 : currentIndex + 1;
                                                setSelectedImage(product.images[nextIndex]);
                                            }}
                                            className="absolute top-1/2 -translate-y-1/2 right-4 bg-white/80 border-none w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200 shadow-md text-[#222222] hover:bg-white hover:scale-110 opacity-100 md:opacity-0 md:group-hover:opacity-100"
                                        >
                                            <span className="material-icons-outlined">chevron_right</span>
                                        </button>
                                    </>
                                )}
                            </div>

                            {/* Thumbnails */}
                            {product.images?.length > 1 && (
                                <div className="flex gap-4 overflow-x-auto pb-2 w-full justify-center">
                                    {product.images.map((img, index) => (
                                        <button
                                            key={index}
                                            onClick={() => setSelectedImage(img)}
                                            className={`w-20 h-20 rounded-xl border-2 border-transparent overflow-hidden cursor-pointer bg-gray-50 transition-all duration-200 p-1 hover:border-gray-200 ${selectedImage === img ? '!border-[#222222] shadow-[0_0_0_2px_rgba(34,34,34,0.1)]' : ''}`}
                                        >
                                            <img src={img} alt={`View ${index + 1}`} className="w-full h-full object-contain mix-blend-multiply" />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Right Column: Product Info & Actions */}
                        <div className="p-6 flex flex-col lg:p-12">
                            <div className="mb-6">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="inline-block text-xs font-semibold uppercase tracking-wider text-gray-500 bg-gray-100 px-3 py-1 rounded-full mb-2">{product.category}</span>
                                    <span className={`text-sm font-semibold px-3 py-1 rounded-full ${product.availabilityStatus === 'In Stock'
                                        ? 'bg-green-100 text-green-700'
                                        : product.availabilityStatus === 'Low Stock'
                                            ? 'bg-yellow-100 text-yellow-700'
                                            : 'bg-red-100 text-red-700'
                                        }`}>
                                        {product.availabilityStatus}
                                    </span>
                                </div>

                                <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-2">{product.title}</h1>

                                <div className="flex flex-wrap items-center gap-4 mb-6">
                                    <div className="text-gray-500 text-sm">
                                        Brand: <span className="text-gray-900 font-semibold">{product.brand}</span> • SKU: {product.sku}
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <div className="flex items-center bg-yellow-50 px-2 py-1 md:px-3 md:py-1.5 rounded-lg border border-yellow-100 text-sm md:text-base">
                                            <span className="font-bold text-amber-500">{product.rating}</span>
                                            <div className="flex text-amber-400 mx-2">
                                                {[...Array(5)].map((_, i) => (
                                                    <span key={i} className="material-icons-outlined text-sm">
                                                        {i < Math.round(product.rating || 0) ? 'star' : 'star_border'}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                        <span className="text-sm text-gray-400 underline decoration-dotted cursor-pointer hover:text-[#222222] transition-colors">
                                            {product.reviews?.length || 0} reviews
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-gray-50 p-6 rounded-2xl mb-8 border border-gray-100">
                                <div className="flex items-baseline gap-4 mb-4">
                                    <span className="text-4xl font-extrabold text-gray-900">${discountedPrice || product.price}</span>
                                    {product.discountPercentage && (
                                        <span className="text-xl text-gray-400 line-through">${product.price}</span>
                                    )}
                                </div>
                                <p className="text-gray-600 leading-relaxed mb-6">
                                    {product.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-4">
                                    {product.tags?.map((tag, i) => (
                                        <span key={i} className="text-xs font-medium text-gray-600 bg-white border border-gray-200 px-3 py-1 rounded-full">#{tag}</span>
                                    ))}
                                </div>

                                <div className="flex flex-col sm:flex-row gap-4">
                                    <button
                                        onClick={onAddCart}
                                        className={`flex-1 py-4 rounded-xl font-bold text-base flex items-center justify-center gap-2 transition-all duration-300 shadow-md hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 ${isProductFound ? 'bg-green-50 text-green-700 border-2 border-green-200 shadow-none hover:bg-green-100' : 'bg-[#222222] text-white hover:bg-black'}`}
                                    >
                                        <span className="material-icons-outlined">
                                            {isProductFound ? 'shopping_cart_checkout' : 'add_shopping_cart'}
                                        </span>
                                        {isProductFound ? 'Go to Cart' : 'Add to Cart'}
                                    </button>

                                    <button
                                        onClick={onToggleWishlist}
                                        className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-200 cursor-pointer border-2 ${isWishlistFound ? 'text-red-500 border-red-300 bg-red-50 hover:bg-red-100 hover:border-red-500' : 'bg-white border-gray-200 text-gray-400 hover:border-red-200 hover:text-red-500 hover:bg-red-50'}`}
                                    >
                                        <span className="material-icons-outlined text-2xl">
                                            {isWishlistFound ? 'favorite' : 'favorite_border'}
                                        </span>
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mt-8">
                                <div className="bg-gray-50 p-4 rounded-xl">
                                    <span className="block text-xs text-gray-500 uppercase tracking-widest mb-1">Warranty</span>
                                    <span className="font-semibold text-gray-800 text-sm">{product.warrantyInformation}</span>
                                </div>
                                <div className="bg-gray-50 p-4 rounded-xl">
                                    <span className="block text-xs text-gray-500 uppercase tracking-widest mb-1">Shipping</span>
                                    <span className="font-semibold text-gray-800 text-sm">{product.shippingInformation}</span>
                                </div>
                                <div className="bg-gray-50 p-4 rounded-xl">
                                    <span className="block text-xs text-gray-500 uppercase tracking-widest mb-1">Returns</span>
                                    <span className="font-semibold text-gray-800 text-sm">{product.returnPolicy}</span>
                                </div>
                                <div className="bg-gray-50 p-4 rounded-xl">
                                    <span className="block text-xs text-gray-500 uppercase tracking-widest mb-1">Min Order</span>
                                    <span className="font-semibold text-gray-800 text-sm">{product.minimumOrderQuantity} units</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Additional Details Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-8">
                    {/* Specifications */}
                    <div>
                        <div className="bg-white p-6 md:p-8 rounded-[20px] border border-gray-100 h-fit">
                            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <span className="material-icons-outlined text-gray-400">straighten</span>
                                Specifications
                            </h3>
                            <div className="specs-list">
                                <div className="flex justify-between py-3 border-b border-gray-100 last:border-0">
                                    <span className="text-gray-500">Weight</span>
                                    <span className="font-medium text-gray-900">{product.weight} oz</span>
                                </div>
                                <div className="flex justify-between py-3 border-b border-gray-100 last:border-0">
                                    <span className="text-gray-500">Width</span>
                                    <span className="font-medium text-gray-900">{product.dimensions?.width}"</span>
                                </div>
                                <div className="flex justify-between py-3 border-b border-gray-100 last:border-0">
                                    <span className="text-gray-500">Height</span>
                                    <span className="font-medium text-gray-900">{product.dimensions?.height}"</span>
                                </div>
                                <div className="flex justify-between py-3 border-b border-gray-100 last:border-0">
                                    <span className="text-gray-500">Depth</span>
                                    <span className="font-medium text-gray-900">{product.dimensions?.depth}"</span>
                                </div>
                            </div>

                            <div className="bg-gray-50 p-4 rounded-xl mt-8 flex items-center gap-4">
                                {product.meta?.qrCode && (
                                    <img src={product.meta.qrCode} alt="QR Code" className="w-16 h-16 mix-blend-multiply" />
                                )}
                                <div className="text-xs text-gray-500 space-y-px">
                                    <p>Created: {formatDate(product.meta?.createdAt)}</p>
                                    <p>Updated: {formatDate(product.meta?.updatedAt)}</p>
                                    <p style={{ fontFamily: 'monospace', marginTop: '4px' }}>{product.meta?.barcode}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Reviews */}
                    <div>
                        <div className="bg-white p-6 md:p-8 rounded-[20px] border border-gray-100">
                            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <span className="material-icons-outlined text-gray-400">reviews</span>
                                Customer Reviews
                                <span className="ml-2 bg-gray-100 text-gray-600 text-sm font-medium px-2.5 py-0.5 rounded-full">{product.reviews?.length || 0}</span>
                            </h3>

                            {product.reviews && product.reviews.length > 0 ? (
                                <div>
                                    {product.reviews.map((review, index) => (
                                        <div key={index} className="pb-6 mb-6 border-b border-gray-100 last:border-0 last:pb-0 last:mb-0">
                                            <div className="flex justify-between mb-2">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center font-bold text-gray-500">
                                                        {review.reviewerName.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <span className="text-sm font-bold text-gray-900 block">{review.reviewerName}</span>
                                                        <span className="text-xs text-gray-400">{review.reviewerEmail}</span>
                                                    </div>
                                                </div>
                                                <span className="text-xs text-gray-400">{formatDate(review.date)}</span>
                                            </div>
                                            <div className="pl-14">
                                                <div className="flex text-yellow-400 text-xs mb-2">
                                                    {[...Array(5)].map((_, i) => (
                                                        <span key={i} className="material-icons-outlined text-sm">
                                                            {i < review.rating ? 'star' : 'star_border'}
                                                        </span>
                                                    ))}
                                                </div>
                                                <p className="text-sm text-gray-600 italic leading-relaxed">"{review.comment}"</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-10 text-gray-400">
                                    <span className="material-icons-outlined text-4xl mb-2">rate_review</span>
                                    <p>No reviews yet for this product.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailsPage;

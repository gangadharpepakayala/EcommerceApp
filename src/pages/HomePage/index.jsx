import React, { useEffect, useState } from 'react'
import NavBar from '../../components/NavBar'
import { getAllProducts } from '../../api/getAllProducts'
import { getAllCategories } from '../../api/getAllCategories'
import { getProductsByCategory } from '../../api/getProductsByCategory'
import ProductCard from '../../components/ProductCard'
import { useCart } from '../../context/cartContext'
import { useSearchParams, useNavigate } from 'react-router-dom'


const HomePage = () => {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('Fashion')
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search');
  const navigate = useNavigate();

  const { cart } = useCart();

  useEffect(() => {
    (async () => {
      const data = await getAllCategories();
      const fashionKeywords = ['mens', 'womens', 'tops', 'sunglasses', 'jewellery', 'bags', 'watches', 'shoes', 'clothing', 'dresses', 'shirts'];

      const sortedData = [...data].sort((a, b) => {
        const slugA = (a.slug || a).toLowerCase();
        const slugB = (b.slug || b).toLowerCase();

        const isFashionA = fashionKeywords.some(keyword => slugA.includes(keyword));
        const isFashionB = fashionKeywords.some(keyword => slugB.includes(keyword));

        if (isFashionA && !isFashionB) return -1;
        if (!isFashionA && isFashionB) return 1;
        return 0;
      });

      setCategories(sortedData);
    })()
  }, [])

  const fetchProducts = async (limit, skip, append = false, category = selectedCategory) => {
    setLoading(true);
    let data;
    if (category === 'Fashion') {
      // Fetch a larger batch to filter client-side since API doesn't support multiple categories
      // 194 is roughly the total products in dummyjson
      data = await getAllProducts(194, 0);
    } else {
      data = await getProductsByCategory(category, limit, skip);
    }

    if (data && data.products) {
      if (category === 'Fashion') {
        const fashionKeywords = ['mens', 'womens', 'tops', 'sunglasses', 'jewellery', 'bags', 'watches', 'shoes', 'clothing', 'dresses', 'shirts', 'handbag', 'heel', 'sneaker', 'sandal'];

        const filteredFashionProducts = data.products.filter(product => {
          const lowerCategory = (product.category || '').toLowerCase();
          const lowerTitle = (product.title || '').toLowerCase();

          // Explicitly exclude non-fashion categories
          if (lowerCategory.includes('laptop') ||
            lowerCategory.includes('automotive') ||
            lowerCategory.includes('motorcycle') ||
            lowerCategory.includes('lighting')) return false;

          return fashionKeywords.some(keyword =>
            lowerCategory.includes(keyword) || lowerTitle.includes(keyword)
          );
        });

        // No sorting needed as we just want to show them
        setProducts(filteredFashionProducts);
        setTotal(filteredFashionProducts.length);
      } else {
        if (append) {
          setProducts(prev => [...prev, ...data.products]);
        } else {
          setProducts(data.products);
        }
        setTotal(data.total);
      }
    }
    setLoading(false);
  }

  useEffect(() => {
    if (searchQuery) {
      if (selectedCategory !== 'Fashion') setSelectedCategory('Fashion');
      // When searching, we search across everything, so we use the getAllProducts logic essentially but filtered by search in the render or via API if supported.
      // The existing logic for search seems to rely on 'All' (now 'Fashion' context or just general fetch)
      // Let's stick to fetching all for search simplicity if modifying existing flow
      fetchProducts(0, 0, false, 'Fashion');
    } else {
      setProducts([]);
      // For specific categories we use pagination, for Fashion we fetch all at once currently
      fetchProducts(50, 0, false, selectedCategory);
    }
  }, [searchQuery, selectedCategory])

  const onLoadMore = () => {
    if (selectedCategory === 'Fashion') return; // detailed pagination for filtered fashion not implemented, simplified to show all
    fetchProducts(50, products.length, true, selectedCategory);
  }

  const filteredProducts = products.filter(product => {
    if (!searchQuery) return true;
    const lowerQuery = searchQuery.toLowerCase();
    return (
      product.title.toLowerCase().includes(lowerQuery) ||
      product.category.toLowerCase().includes(lowerQuery)
    );
  });

  const onCategorySelect = (categorySlug) => {
    setSelectedCategory(categorySlug);
  }

  return (
    <div className="min-h-screen bg-[#eff7ff] pb-20 font-sans">
      <NavBar />

      {/* Category Filter Section */}
      {!searchQuery && (
        <div className="w-full overflow-x-auto pb-4 mb-8 px-6 no-scrollbar">
          <div className="flex gap-3 pb-2 w-max mx-auto md:mx-0">
            <button
              onClick={() => onCategorySelect('Fashion')}
              className={`px-6 py-3 rounded-full whitespace-nowrap text-sm font-semibold transition-all duration-200 border cursor-pointer ${selectedCategory === 'Fashion' ? 'bg-[#222222] text-white shadow-md -translate-y-[1px] border-[#222222]' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-100 hover:text-gray-900 hover:border-gray-300'}`}
            >
              Fashion
            </button>
            {categories.map((cat, index) => {
              const name = cat.name || cat;
              const slug = cat.slug || cat;
              return (
                <button
                  key={index}
                  onClick={() => onCategorySelect(slug)}
                  className={`px-6 py-3 rounded-full whitespace-nowrap text-sm font-semibold transition-all duration-200 border cursor-pointer ${selectedCategory === slug ? 'bg-[#222222] text-white shadow-md -translate-y-[1px] border-[#222222]' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-100 hover:text-gray-900 hover:border-gray-300'}`}
                >
                  {name}
                </button>
              )
            })}
          </div>
        </div>
      )}

      <main className='max-w-[1600px] mx-auto px-6'>
        {products.length === 0 && loading ? (
          <div className="py-20 text-center text-gray-400 text-lg">
            <div className="inline-block w-8 h-8 border-4 border-gray-200 border-t-[#222222] rounded-full animate-spin"></div>
            <p className="mt-4">Loading curated products...</p>
          </div>
        ) : filteredProducts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8 justify-items-center mb-12">
              {filteredProducts.map(product => (<ProductCard key={product.id} product={product} />))}
            </div>

            {!searchQuery && products.length < total && (
              <div className="flex justify-center pb-10">
                <button
                  onClick={onLoadMore}
                  disabled={loading}
                  className="px-8 py-3 bg-white border border-gray-200 text-gray-700 font-semibold rounded-xl transition-all duration-200 shadow-sm flex items-center gap-2 cursor-pointer hover:bg-gray-50 hover:-translate-y-[1px] hover:shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-gray-400 border-t-[#222222] rounded-full animate-spin"></div>
                      Loading...
                    </>
                  ) : (
                    'Load More'
                  )}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 px-6 bg-white rounded-3xl shadow-sm text-center max-w-xl mx-auto my-8">
            <div className="w-[120px] h-[120px] bg-gray-50 rounded-full flex items-center justify-center mb-6">
              <span className="material-icons-outlined text-6xl text-gray-300">search_off</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">No results found</h2>
            <p className="text-gray-500 mb-8 max-w-xs">
              {searchQuery
                ? `We couldn't find any products matching "${searchQuery}".`
                : `No products found in this category.`}
            </p>
            {searchQuery && (
              <button
                onClick={() => navigate('/')}
                className="px-8 py-3 bg-[#222222] text-white font-semibold rounded-xl transition-all duration-200 shadow-sm hover:bg-black hover:-translate-y-[1px] hover:shadow-lg cursor-pointer"
              >
                Clear Search
              </button>
            )}
            {!searchQuery && selectedCategory !== 'All' && (
              <button
                onClick={() => setSelectedCategory('All')}
                className="px-8 py-3 bg-[#222222] text-white font-semibold rounded-xl transition-all duration-200 shadow-sm hover:bg-black hover:-translate-y-[1px] hover:shadow-lg cursor-pointer"
              >
                View All Products
              </button>
            )}
          </div>
        )}
      </main>
    </div>
  )
}

export default HomePage
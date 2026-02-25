import { useEffect, useState } from "react";
import { FiHeart, FiShoppingCart } from "react-icons/fi";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';

const MoreWork = () => {
    const [productItems, setProductItems] = useState([]);
    const [wishlist, setWishlist] = useState([]);
    
    useEffect(() => {
        fetch('https://techbazar24-server.vercel.app/products')
            .then(res => res.json())
            .then(data => {
                const productsArray = Array.isArray(data) ? data : (data.products || []);
                const productsWithIds = productsArray.map((item, index) => ({
                    ...item,
                    id: item.id || index + 1,
                    discount: item.discount || Math.floor(Math.random() * 30) + 5 // Add random discount if not present
                }));
                setProductItems(productsWithIds);
            })
            .catch(error => console.error("Error loading products:", error));
    }, []);

    const toggleWishlist = (productId) => {
        setWishlist(prev => 
            prev.includes(productId) 
                ? prev.filter(id => id !== productId) 
                : [...prev, productId]
        );
    };

    const addToCart = (product) => {
        console.log("Added to cart:", product);
        alert(`${product.productName} added to cart!`);
    };

    return (
        <div className="py-12 px-4 md:px-8 lg:px-16 bg-[#f5f9ff] dark:bg-gray-900">
            <div className='relative h-[80px] md:h-[155px] flex justify-start items-center mb-8 md:mb-12'>
                <p className='font-extrabold text-[#DDDDDD] dark:text-gray-800 text-[50px] md:text-[100px] h-[50px] md:h-[100px] uppercase top-0 left-0 absolute m-0'>More Of Our Work</p>
                <h2 className='font-extrabold text-[#0C9DCA] dark:text-cyan-300 text-3xl md:text-6xl absolute pl-3 md:pl-12 tracking-[-1.80px]'>More Of Our Work</h2>
            </div>

            <div className="relative">
                <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    spaceBetween={30}
                    slidesPerView={1}
                    breakpoints={{
                        640: { slidesPerView: 2 },
                        1024: { slidesPerView: 4 }
                    }}
                    navigation
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 3000 }}
                    loop={true}
                    className="px-2 py-6"
                >
                    {productItems.map((item) => (
                        <SwiperSlide key={item.id}>
                            <div className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group">
                                <div className="relative h-60 overflow-hidden">
                                    {item.discount && (
                                        <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md z-10">
                                            -{item.discount}%
                                        </span>
                                    )}
                                    <img
                                        src={item.image}
                                        alt={item.productName}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <button
                                        onClick={() => toggleWishlist(item.id)}
                                        className={`absolute top-3 right-3 p-2 rounded-full ${wishlist.includes(item.id) ? 'bg-red-500 text-white' : 'bg-white text-gray-800'} shadow-md hover:scale-110 transition z-10`}
                                    >
                                        <FiHeart className="text-lg" />
                                    </button>
                                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                                        <button
                                            onClick={() => addToCart(item)}
                                            className="w-full bg-[#0C9DCA] hover:bg-[#0a8cb4] text-white py-2 rounded-md flex items-center justify-center gap-2 transition transform translate-y-5 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 duration-300"
                                        >
                                            <FiShoppingCart />
                                            <span>Add to Cart</span>
                                        </button>
                                    </div>
                                </div>
                                <div className="p-4">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="font-bold text-lg dark:text-white line-clamp-1">{item.productName}</h3>
                                        <div className="flex flex-col items-end">
                                            <span className="font-bold text-lg text-[#0C9DCA] dark:text-cyan-300">
                                                ${(item.price * (1 - (item.discount/100))?.toFixed(2))}
                                            </span>
                                            {item.discount > 0 && (
                                                <span className="text-sm text-gray-400 line-through">
                                                    ${item.price?.toFixed(2)}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-3 line-clamp-2">{item.description || `${item.brand} | ${item.model}`}</p>
                                    <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                                        <span className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">SKU: {item.SKU}</span>
                                        <span className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">{item.warranty}</span>
                                    </div>
                                    <div className="mt-3 flex items-center">
                                        <div className="flex text-yellow-400">
                                            {[...Array(5)].map((_, i) => (
                                                <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                </svg>
                                            ))}
                                        </div>
                                        <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">(24 reviews)</span>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    );
};

export default MoreWork;
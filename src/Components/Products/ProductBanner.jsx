import React from 'react';

const ProductBanner = () => {
    const backgroundStyle = {
        backgroundImage: "url('https://i.ibb.co.com/0pRbvBFS/pageBg.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
    };

    return (
        <div>
            <div
                className="w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-screen flex items-center justify-center lg:justify-end px-4 sm:px-8 md:px-16 lg:px-32"
                style={backgroundStyle}
            >
                <div className="flex flex-col max-w-full sm:max-w-[500px] md:max-w-[600px] lg:max-w-[480px] dark:bg-gray-800/80 p-6 rounded-lg lg:ml-auto">
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#0C9DCA] mb-4 sm:mb-6">Our Products</h2>
                    <p className="text-base sm:text-lg text-black dark:text-white leading-relaxed text-justify">
                        Techbazar24 is dedicated to providing innovative software solutions to meet the diverse needs of our customers. Our goal is to create products that truly help you accomplish your business objectives. We design our software with the latest technology, always keeping real-world use in mind. This ensures our products are reflexive and efficient, allowing your team to work at their best .
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ProductBanner;
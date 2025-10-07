import React, { useState } from 'react';
import UseProducts from '../Hooks/UseProducts';
import ProductCart from './ProductCart';

const AllProducts = () => {
    const {products} = UseProducts();
    const [search, setSearch] = useState('')
    const term = search.trim().toLocaleLowerCase();
    const searchProducts = term? products.filter(product =>product.name.toLocaleLowerCase().includes(term)) : products;

    return (
        <div>
            <div className='flex justify-between items-center max-w-7xl mx-auto'>
                <h1 className='text-3xl font-semibold p-5'>All Products <span className='text-sm text-gray-500'>({searchProducts.length} Products found)</span></h1>
                
                <label className="input">
                    <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                        <g
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        strokeWidth="2.5"
                        fill="none"
                        stroke="currentColor"
                        >
                        <circle cx="11" cy="11" r="8"></circle>
                        <path d="m21 21-4.3-4.3"></path>
                        </g>
                    </svg>
                    <input value={search} onChange={(e) =>setSearch(e.target.value)} type="search" required placeholder="Search" />
                </label>

            </div>
            <div className='grid grid-cols-1 lg:grid-cols-3 py-10 px-5 gap-4 max-w-7xl mx-auto'>
                {
                searchProducts.map(product => <ProductCart key={product.id} product={product}></ProductCart>)
                }
            </div>
        </div>
    );
};

export default AllProducts;
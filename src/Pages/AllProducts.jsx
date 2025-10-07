import React from 'react';
import UseProducts from '../Hooks/UseProducts';
import ProductCart from './ProductCart';

const AllProducts = () => {
    const {products} = UseProducts();

    return (
        <div>
            <div className='flex justify-between items-center max-w-7xl mx-auto'>
                <h1 className='text-3xl font-semibold p-5'>All Products</h1>
                <button className='btn font-bold'>Search</button>
            </div>
            <div className='grid grid-cols-1 lg:grid-cols-3 py-10 px-5 gap-4 max-w-7xl mx-auto'>
                {
                products.map(product => <ProductCart key={product.id} product={product}></ProductCart>)
                }
            </div>
        </div>
    );
};

export default AllProducts;
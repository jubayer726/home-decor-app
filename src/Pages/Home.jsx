import React from 'react';
import { Link } from 'react-router';
import UseProducts from '../Hooks/UseProducts';
import ProductCart from './ProductCart';

const Home = () => {

    const {products, loading, error} = UseProducts();

    const featureProducts = products.slice(0, 6)
    return (
        <div>
            <div className='flex justify-between items-center max-w-7xl mx-auto'>
                <h1 className='text-3xl font-semibold p-5'>Feature Products</h1>
                <Link className='btn font-bold' to='/allProducts'>See More</Link>
            </div>
            <div className='grid grid-cols-1 lg:grid-cols-3 py-10 px-5 gap-4 max-w-7xl mx-auto'>
                {
                featureProducts.map(product => <ProductCart key={product.id} product={product}></ProductCart>)
                }
            </div>
        </div>
    );
};

export default Home;
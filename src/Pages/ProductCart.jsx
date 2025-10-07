import React from 'react';
import { Link } from 'react-router';

const ProductCart = ({product}) => {

    const {name, image, category, price, id} = product

    return (
        <div>
            <div className="card bg-base-100 w-96 shadow-sm hover:scale-105 transition ease-in-out">
            <figure>
                <img className='p-5 rounded-2xl' src={image} alt="Furniture" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{name}</h2>
                <p>Category: {category}</p>
                <h2 className="card-title">Price: ${price}</h2>
                <div className="card-actions justify-end">
                <Link to={`/ProductDetails/${id}`} className="btn btn-outline">View Details</Link>
                </div>
            </div>
            </div>
        </div>
    );
};

export default ProductCart;
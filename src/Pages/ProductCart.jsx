import React from 'react';

const ProductCart = ({product}) => {

    const {name, image, category, price} = product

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
                <button className="btn btn-primary">Buy Now</button>
                </div>
            </div>
            </div>
        </div>
    );
};

export default ProductCart;
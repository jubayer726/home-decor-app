import React from 'react';
import { useParams } from 'react-router';
import UseProducts from '../Hooks/UseProducts';

const ProductDetails = () => {
    const {id} = useParams();

    const {products, loading} = UseProducts();
    
    const product = products.find(p => String(p.id) === id)

    if(loading) return <h1>Loading....</h1>
    const {image, name,category, material, description, stock, price} = product || {}; 
    

    const handleAddToWishlist = () => {

        const existingList = JSON.parse(localStorage.getItem('wishlist'))
        let updateList = []
        if(existingList){
            const isDuplicate = existingList.some(p=>p.id === product.id)
            if(isDuplicate) return alert ("Already exits this item")
            updateList = [...existingList, product]
        }
        else{
            updateList.push(product)
        }
        localStorage.setItem('wishlist', JSON.stringify(updateList));
    }
    
    return (
        <div className='max-w-7xl mx-auto p-10 '>
            <div className="card bg-base-100 w-[700px] shadow-sm">
            <figure>
                <img className='p-5 rounded-2xl' src={image} alt="Furniture" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{name}</h2>
                <p>Category: {category}</p>
                <p>Material: {material}</p>
                <p>Description: {description}</p>
                <h2 className="card-title">Price: ${price}</h2>
                <h2 className="card-title">stock: {stock}</h2>
                <div className="card-actions justify-end">
                    <button onClick={handleAddToWishlist} className="btn btn-outline">Add to Wishlish</button>
                </div>
            </div>
            </div>
             
        </div>
    );
};

export default ProductDetails;
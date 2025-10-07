import React, { useEffect, useState } from 'react';

const Wishlist = () => {

    const [sortOrder, setSortOrder] = useState('none')
    const [wishlist, setWishlist] = useState([])
    
    useEffect(()=>{
        const saveList = JSON.parse(localStorage.getItem('wishlist'));
        if(saveList) setWishlist(saveList)
    }, [])

    const sortItem = () =>{
        if(sortOrder === "price-asc"){
            return [...wishlist].sort((a, b)=> a.price - b.price)
        }
        else if(setSortOrder === "price-desc"){
            return [...wishlist].sort((a, b)=> b.price - a.price) 
        }else{
                return wishlist
            }
    }
    

    const handleRemove = (id) =>{
        const existingList = JSON.parse(localStorage.getItem('wishlist'))
        let updateList = existingList.filter(p=>p.id !== id)
            setWishlist(updateList);
        localStorage.setItem('wishlist', JSON.stringify(updateList))
    }

    return (
        <div className='max-w-7xl mx-auto p-10'> 

            <div className='flex justify-between items-center'>

                <h1 className='p-8 text-3xl font-semibold'>Wishlist items: ( {wishlist.length} )</h1>

                <label className='form-control w-full max-w-xs'>
                    <select className='select select-bordered'
                        value={sortOrder} onChange ={e => setSortOrder(e.target.value)}>
                        <option value='none'>Sort by price</option>
                        <option value='price-asc'>Low-&gt;High</option>
                        <option value='price-desc'>High-&gt;Low</option>
                    </select>
                </label>
            </div>

            <div className='space-y-5'>

                {
                    sortItem().map((p, id)=>
                        <div key={id} className="card card-side bg-base-100 shadow-sm">
                            <figure>
                                <img className='w-[150px] p-5'
                                src={p.image}
                                alt="Movie" />
                            </figure>
                            <div className="card-body">
                                <h2 className="card-title">{p.name}</h2>
                                <p>{p.category}</p>
                                <div className="card-actions justify-end">
                                <h2 className="card-title px-3">{p.price}$</h2>
                                <button  onClick={()=>handleRemove(p.id)} className="btn btn-primary">Remove</button>
                                </div>
                            </div>
                            </div>
                    )
                }
            </div>
        </div>
    );
};

export default Wishlist;
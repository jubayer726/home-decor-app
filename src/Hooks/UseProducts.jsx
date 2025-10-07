import axios from 'axios'
import React, { useEffect, useState } from 'react';

const UseProducts = () => {

    const [products, setProducts] = useState([])
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        setLoading(true)
        axios('/furnitureData.json')
        .then(data=>setProducts(data.data))
        .catch(err=>setError(err))
        .finally(() =>setLoading(false))
    }, [])
    return {products, loading, error};
};

export default UseProducts;
import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const ProductsDetails = () => {
    const { productId } = useParams();
    const navigate = useNavigate();

    return (
        <div>
            <div>product details for {productId}</div>
            <button onClick={() => navigate(-1)}>Go Back</button>
        </div>
    )
}

export default ProductsDetails;
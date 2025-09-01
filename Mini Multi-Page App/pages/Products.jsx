import React from 'react'
import { Link } from 'react-router-dom'

const Products = () => {
    return (
        <div>
            <h1>Products</h1>
            <ul>
                <li><Link to="/Products/1">Product 1</Link></li>
                <li><Link to="/Products/2">Product 2</Link></li>
            </ul>
        </div>
    )
}

export default Products
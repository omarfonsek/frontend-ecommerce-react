import { useState } from "react";

function ProductCard({ product }) {
    const [quantity, setQuantity] = useState(1);
    return (
        <div className="product-card">
        <img
        src={product.image}
        alt={product.title}
        style={{ width: '200px', height: '200pv', objectFit: 'contain' }}
        />
        <div className="product-info">
        <h3>{product.title}</h3>
        <p>{product.description.substring(0, 100)}...</p>
        <p className="price">${product.price}</p>
        <button onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
            disabled={quantity === 1}
            >
            -
        </button>
        <span>{quantity}</span>
        <button onClick={() => setQuantity(prev => prev + 1)}
            >
                +
        </button>
        </div>
        <br/>
        <button className="add-to-cart">
            Add to Cart
        </button>
    </div>
    );
}

export default ProductCard;
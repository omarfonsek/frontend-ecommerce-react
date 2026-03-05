import { useContext } from "react";
import { ProductContext } from "../context/Context";
import ProductCard from "../components/ProductCard";

function HomePage() {
    const { products, loading, error } = useContext(ProductContext);

    if (loading) return <div>Loading products...</div>
    if (error) return <div>{error}</div>

    return (
        <div className="homepage">
            <div className="product-grid">
            {products.map(product => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
        </div>
    );
}

export default HomePage;


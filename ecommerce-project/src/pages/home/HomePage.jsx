import axios from "axios";
window.axios = axios;
import { useSearchParams } from "react-router";
import { useEffect, useState } from "react";
import { Header } from "../../components/Header";
import { ProductsGrid } from "./ProductsGrid";
import "./HomePage.css";

export function HomePage({ cart, loadCart }) {
  const [products, setProducts] = useState([]);
  const [searchParams] = useSearchParams();
  const search = searchParams.get("search");

  useEffect(() => {
    const getHomeData = async () => {
      if (search === null) {
        const response = await axios.get("/api/products");
        setProducts(response.data);
      } else {
        const response = await axios.get(`/api/products?search=${search}`);
        setProducts(response.data);
      }
    };

    getHomeData();
  }, [search]);

  return (
    <>
      <link rel="icon" type="image/svg+xml" href="home-favicon.png" />

      <title>Ecommerce Project</title>

      <Header cart={cart} />

      <div className="home-page">
        {/* Hero Banner */}
        <div className="hero-banner">
          <div className="hero-content">
            <h1 className="hero-title">Discover Amazing Products</h1>
            <p className="hero-subtitle">Quality items at unbeatable prices</p>
          </div>
        </div>

        {/* Products Section */}
        <div className="products-section">
          {search && <h2 className="products-title">Search Results</h2>}
          <ProductsGrid products={products} loadCart={loadCart} />
        </div>
      </div>
    </>
  );
}

import { useState, useEffect } from "react";
import "./home.css";

function Home() {
  const products = [
    {
      id: 1,
      name: "Men's Hoodie",
      price: "₹999",
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
    },
    {
      id: 2,
      name: "Toy Car",
      price: "₹499",
      image:
        "https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=500",
    },
    {
      id: 3,
      name: "Fresh Fruits",
      price: "₹299",
      image:
        "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=500",
    },
    {
      id: 4,
      name: "Gaming Headset",
      price: "₹2499",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    },
    {
      id: 5,
      name: "Running Shoes",
      price: "₹1999",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    },
    {
      id: 6,
      name: "Women's Dress",
      price: "₹1499",
      image:
        "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500",
    },
  ];

  const [search, setSearch] = useState("");

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    const updatedCart = cart.filter((_, i) => i !== index);
    setCart(updatedCart);
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <h1>Big Summer Sale 2026</h1>
          <p>Up To 70% OFF On Fashion, Toys & Electronics</p>
          <button>Shop Now</button>
        </div>
      </section>

      {/* Search */}
      <section className="search-section">
        <input
          type="text"
          placeholder="Search Products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </section>

      {/* Categories */}
      <section className="categories">
        <h2>Shop By Category</h2>

        <div className="category-grid">
          <div className="category-card">👕 Fashion</div>
          <div className="category-card">🧸 Toys</div>
          <div className="category-card">💻 Electronics</div>
          <div className="category-card">🥦 Grocery</div>
          <div className="category-card">👟 Footwear</div>
          <div className="category-card">💄 Beauty</div>
        </div>
      </section>

      {/* Products */}
      <section className="products">
        <h2>Featured Products</h2>

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <div className="card" key={product.id}>
              <img src={product.image} alt={product.name} />

              <div className="card-body">
                <h3>{product.name}</h3>
                <p>{product.price}</p>

                <div className="btns">
                  <button
                    className="cart-btn"
                    onClick={() => addToCart(product)}
                  >
                    Add To Cart
                  </button>

                  <button className="buy-btn">
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Cart */}
      <section className="cart-section">
        <h2>🛒 My Cart ({cart.length})</h2>

        {cart.length === 0 ? (
          <p>No Products Added Yet</p>
        ) : (
          cart.map((item, index) => (
            <div key={index} className="cart-item">
              <span>{item.name}</span>
              <span>{item.price}</span>

              <button
                className="remove-btn"
                onClick={() => removeFromCart(index)}
              >
                Remove
              </button>
            </div>
          ))
        )}
      </section>

      {/* Offer */}
      <section className="offer">
        <h2>🎉 Flat 50% OFF</h2>
        <p>Limited Time Offer On All Products</p>
      </section>

      {/* Footer */}
      <footer>
        <div className="footer-container">
          <div>
            <h2>ShopKart</h2>
            <p>Your one-stop online shopping destination.</p>
          </div>

          <div>
            <h3>Quick Links</h3>
            <p>Home</p>
            <p>Products</p>
            <p>Contact</p>
          </div>

          <div>
            <h3>Contact</h3>
            <p>Email: support@shopkart.com</p>
            <p>Phone: +91 9876543210</p>
          </div>
        </div>

        <hr />

        <p className="copyright">
          © 2026 ShopKart. All Rights Reserved.
        </p>
      </footer>
    </>
  );
}

export default Home;
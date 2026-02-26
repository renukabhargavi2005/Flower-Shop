import { useState, useEffect } from "react";
import rose from "./assets/da1c97e6100e17a9e4bdf5a2b2e1c043.jpg";
import tulip from "./assets/istockphoto-1369976302-612x612.jpg";
import lily from "./assets/photo-1559153938-5a828158d753.png";
import orchid from "./assets/photo-1501973931234-5ac2964cd94a.png";

function FlowerShop() {
  const [flowers] = useState([
    { id: 1, name: "Rose", price: 50, image: rose },
    { id: 2, name: "Tulip", price: 60, image: tulip },
    { id: 3, name: "Lily", price: 70, image: lily },
    { id: 4, name: "Orchid", price: 100, image: orchid },
  ]);

  const [cart, setCart] = useState([]);
  const [showMessage, setShowMessage] = useState(false);
  const [name, setName] = useState("");

  // useEffect example
  useEffect(() => {
    console.log("Cart updated:", cart);
  }, [cart]);

  const addToCart = (flower) => {
    setCart([...cart, flower]);
    setShowMessage(true);

    setTimeout(() => {
      setShowMessage(false);
    }, 2000);
  };

  return (
    <div className="container">
      <h1>🌸 Flower Shop</h1>

      {/* FORM */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          alert("Order placed by " + name);
        }}
      >
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <button type="submit">Place Order</button>
      </form>

      {/* CONDITIONAL RENDERING */}
      {showMessage && <p className="success">Item Added to Cart!</p>}

      {/* LIST + KEY */}
      <div className="flower-grid">
        {flowers.map((flower) => (
          <div className="card" key={flower.id}>
            <img src={flower.image} alt={flower.name} />
            <h2>{flower.name}</h2>
            <p>₹{flower.price}</p>
            <button onClick={() => addToCart(flower)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <h3>Total Items in Cart: {cart.length}</h3>
    </div>
  );
}

export default FlowerShop;
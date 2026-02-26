import { Routes, Route, Link } from "react-router-dom";
import FlowerShop from "./FlowerShop";
import Cart from "./Cart";

function App() {
  return (
    <>
      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/cart">Cart</Link>
      </nav>

      <Routes>
        <Route path="/" element={<FlowerShop />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </>
  );
}

export default App;
import { Link, Routes, Route } from "react-router-dom";
import AllProducts from "./shop/AllProducts";
import Mens from "./shop/Mens";
import Womens from "./shop/Womens";

function Shop() {
  return (
    <div>
      <h1>Shop Page</h1>
      <nav>
        <ul>
          <li><Link to="">All Products</Link></li>
          <li><Link to="mens">Mens</Link></li>
          <li><Link to="womens">Womens</Link></li>
        </ul>
      </nav>

      <Routes>
        <Route path="/" element={<AllProducts />} />
        <Route path="mens" element={<Mens />} />
        <Route path="womens" element={<Womens />} />
      </Routes>
    </div>
  );
}

export default Shop;

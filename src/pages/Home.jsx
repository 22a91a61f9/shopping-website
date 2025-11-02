import "./Home.css";
import { Link } from "react-router-dom";

const categories = [
  {
    id: "men",
    name: "Men",
    img: "https://images.pexels.com/photos/428340/pexels-photo-428340.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "women",
    name: "Women",
    img: "https://images.pexels.com/photos/7679467/pexels-photo-7679467.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "kids",
    name: "Kids",
    img: "https://images.pexels.com/photos/1648374/pexels-photo-1648374.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "beauty",
    name: "Beauty",
    img: "https://images.pexels.com/photos/3373739/pexels-photo-3373739.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "home",
    name: "Home",
    img: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "accessories",
    name: "Accessories",
    img: "https://images.pexels.com/photos/994517/pexels-photo-994517.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
];


const heroBanners = [
  // main hero (full screen)
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=2000&q=80",
  // extra hero slides (if you later convert to a slider)
  "https://images.unsplash.com/photo-1503342217505-b0a15effaa2b?auto=format&fit=crop&w=2000&q=80",
  "https://images.unsplash.com/photo-1520975912372-8f4a9b1b8b9a?auto=format&fit=crop&w=2000&q=80",
];

export default function Home() {
  return (
    <div className="home">
      <section className="banner">
        <img src={heroBanners[0]} alt="Main Banner" className="banner-img" />
        <div className="banner-text">
          <h1>End of Season Sale</h1>
          <p>Up to 60% OFF on your favorite brands!</p>
          <Link to="/products" className="shop-btn">Shop Now</Link>
        </div>
      </section>

      <section className="featured-strip">
        <div className="strip-item">
          <img src="https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=1200&q=60" alt="offer-1"/>
        </div>
        <div className="strip-item">
          <img src="https://images.unsplash.com/photo-1495121605193-b116b5b09b14?auto=format&fit=crop&w=1200&q=60" alt="offer-2"/>
        </div>
        <div className="strip-item">
          <img src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=60" alt="offer-3"/>
        </div>
      </section>

      <h2 className="section-title">Shop by Category</h2>

      <div className="category-grid">
        {categories.map((cat) => (
          <Link to={`/products?category=${cat.id}`} key={cat.id} className="category-card">
            <img src={cat.img} alt={cat.name} />
            <h3>{cat.name}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
}

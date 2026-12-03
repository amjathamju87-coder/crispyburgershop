import { Link } from "react-router-dom";
import { FaArrowRight, FaStar } from "react-icons/fa";
import burgerLogo from "../Asset/homeimg1.jpg";
import "../styles/Home.css";

function Home() {

  return (
    <section className="home-container">

      <div className="home-content">

        <p className="home-subtitle">
          <FaStar /> THE BEST BURGER IN TOWN
        </p>

        <h1>
          TASTE THE <span>REAL</span>
          <br />
          BURGER.
        </h1>

        <p className="home-description">
          Delicious burgers made with fresh ingredients.
          Enjoy every bite with our special taste and
          unforgettable flavour.
        </p>

        <div className="home-buttons">

          <Link to="/menu" className="home-btn">
            Explore Menu <FaArrowRight />
          </Link>

          <Link to="/about" className="about-btn">
            About Us
          </Link>

        </div>

        <div className="home-info">

          <div>
            <h2>100%</h2>
            <p>Fresh Food</p>
          </div>

          <div>
            <h2>20+</h2>
            <p>Burger Items</p>
          </div>

          <div>
            <h2>5★</h2>
            <p>Best Taste</p>
          </div>

        </div>

      </div>

      <div className="home-image">
        <img src={burgerLogo} alt="Delicious Burger" />

        <div className="price-tag">
          <p>Starting From</p>
          <h2>₹149</h2>
        </div>
      </div>



    </section>
  );
}

export default Home;

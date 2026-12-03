
import { FaCheckCircle, FaHamburger, FaLeaf, FaAward } from "react-icons/fa";
import image from "../Asset/aboutimg.jpg";
import "../styles/About.css";

function About() {

  return (
    <section className="about-section">

      <div className="about-image">

       <img src={image} alt=" Burger shop" />

        <div className="about-badge">
          <h2>100%</h2>
          <p>Fresh Taste</p>
        </div>

      </div>

      <div className="about-content">

        <p className="about-subtitle">
          ABOUT CRISPY BURGER
        </p>

        <h1>
          We Make The Best
          <span> Burgers</span>
          <br />
          In The Town
        </h1>

        <p className="about-description">
          Welcome to Crispy Burger! We believe that
          great food brings people together.

          Our burgers are made with fresh ingredients,
          delicious flavours and lots of love.
        </p>

        <div className="about-features">

          <div className="feature">
            <FaCheckCircle />
            <h3>Fresh Ingredients</h3>
          </div>

          <div className="feature">
            <FaHamburger />
            <h3>Delicious Burgers</h3>
          </div>

          <div className="feature">
            <FaLeaf />
            <h3>Quality Food</h3>
          </div>

          <div className="feature">
            <FaAward />
            <h3>Best Service</h3>
          </div>

        </div>

        <div className="about-bottom">
          <h2>CRISPY BURGER</h2>
          <p>Fresh Taste. Happy Moments.</p>
        </div>

      </div>

    </section>
  );
}

export default About;

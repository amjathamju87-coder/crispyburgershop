
import "../styles/Gallery.css";

import image1 from "../Asset/varient1.jpg";
import image2 from "../Asset/varient2.jpg";
import image3 from "../Asset/varient3.jpg";
import image4 from "../Asset/varient4.jpg";
import image5 from "../Asset/varient5.jpg";
import image6 from "../Asset/varient6.jpg";

function Gallery() {

  return (
    <section className="gallery-section">

      <div className="gallery-heading">
        <p>OUR FOOD GALLERY</p>

        <h1>
          Delicious <span>Moments</span>
        </h1>

        <p className="gallery-description">
          Take a look at our delicious burgers and
          discover your favourite taste.
        </p>
      </div>

      <div className="gallery-container">

        {/* Image Card 1 */}

        <div className="gallery-card">
          <img src={image1} alt="Classic Burger" />
          <div className="gallery-overlay">
            <h2>Classic Burger</h2>
            <p>Fresh & Delicious</p>
          </div>
        </div>

        {/* Image Card 2 */}

        <div className="gallery-card">
          <img src={image2} alt="Chicken Burger" />
          <div className="gallery-overlay">
            <h2>Chicken Burger</h2>
            <p>Crispy & Tasty</p>
          </div>
        </div>

        {/* Image Card 3 */}

        <div className="gallery-card">
          <img src={image3} alt="Cheese Burger" />
          <div className="gallery-overlay">
            <h2>Cheese Burger</h2>
            <p>Extra Cheese</p>
          </div>
        </div>

        {/* Image Card 4 */}

        <div className="gallery-card">
          <img src={image4} alt="Double Burger" />
          <div className="gallery-overlay">
            <h2>Double Burger</h2>
            <p>Double Happiness</p>
          </div>
        </div>

        {/* Image Card 5 */}

        <div className="gallery-card">
          <img src={image5} alt="Special Burger" />
          <div className="gallery-overlay">
            <h2>Special Burger</h2>
            <p>Our Special Taste</p>
          </div>
        </div>

        {/* Image Card 6 */}

        <div className="gallery-card">
          <img src={image6} alt="Fresh Burger" />
          <div className="gallery-overlay">
            <h2>Fresh Burger</h2>
            <p>Made With Love</p>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Gallery;

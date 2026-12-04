
import "../styles/Menu.css";

import image1 from "../Asset/varient1.jpg";
import image2 from "../Asset/varient2.jpg";
import image3 from "../Asset/varient3.jpg";
import image4 from "../Asset/varient4.jpg";

function Menu() {

    function handleOrder(burgerName, price) {

        const message = `Hello CRISPT BURGER!

      I would like to order:
      Burger: ${burgerName}
      Price: ${price}

      Please confirm my order.`;

     const whatsappURL = `https://wa.me/919087971012?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank");
    }

    return (
        <section className="menu-section">

            {/* Heading */}

            <div className="menu-heading">
                <p>OUR SPECIAL MENU</p>

                <h1>
                    Explore Our <span>Delicious Burgers</span>
                </h1>

                <p className="menu-description">
                    Fresh ingredients, amazing taste and unforgettable flavour.
                </p>
            </div>

            {/* Burger Container */}

            <div className="menu-container">

                {/* Burger 1 */}

                <div className="burger-card">

                    <img src={image1} alt="Classic Burger" />

                    <div className="burger-details">
                        <h2>Classic Burger</h2>

                        <p>
                            Fresh vegetables with juicy beef and cheese.
                        </p>

                        <h3>₹149</h3>

                        <button onClick={() => handleOrder("Classic Burger", "₹149")}>
                            Order Now
                        </button>
                    </div>

                </div>

                {/* Burger 2 */}

                <div className="burger-card">

                    <img src={image2} alt="Chicken Burger" />

                    <div className="burger-details">
                        <h2>Chicken Burger</h2>

                        <p>
                            Crispy chicken with our special sauce.
                        </p>

                        <h3>₹199</h3>

                        <button onClick={() => handleOrder("Chicken Burger", "₹199")}>
                            Order Now
                        </button>
                    </div>

                </div>

                {/* Burger 3 */}

                <div className="burger-card">

                    <img src={image3} alt="Cheese Burger" />

                    <div className="burger-details">
                        <h2>Cheese Burger</h2>

                        <p>
                            Delicious burger with extra melted cheese.
                        </p>

                        <h3>₹179</h3>

                        <button onClick={() => handleOrder("Cheese Burger", "₹179")}>
                            Order Now
                        </button>
                    </div>

                </div>

                {/* Burger 4 */}

                <div className="burger-card">

                    <img src={image4} alt="Double Burger" />

                    <div className="burger-details">
                        <h2>Double Burger</h2>

                        <p>
                            Double patty with double delicious taste.
                        </p>

                        <h3>₹249</h3>

                        <button onClick={() => handleOrder("Double Burger", "₹249")}>
                            Order Now
                        </button>
                    </div>

                </div>

            </div>

        </section>
    );
}

export default Menu;

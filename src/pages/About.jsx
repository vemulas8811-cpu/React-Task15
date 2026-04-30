
import "../styles/About.css";

const About = () => {
  return (
    <div className="about-container">
      <h1>About Us</h1>

      <p>
        Welcome to FoodApp! We are passionate about delivering delicious and
        high-quality food right to your doorstep.
      </p>

      <p>
        Our mission is to provide fresh meals with great taste at affordable
        prices. We focus on quality ingredients and quick service.
      </p>

      <div className="about-features">
        <div className="feature-box">
          <h3>🍔 Quality Food</h3>
          <p>We use fresh ingredients for every dish.</p>
        </div>

        <div className="feature-box">
          <h3>🚚 Fast Delivery</h3>
          <p>Quick and reliable delivery service.</p>
        </div>

        <div className="feature-box">
          <h3>💰 Affordable Prices</h3>
          <p>Great food at reasonable prices.</p>
        </div>
      </div>
    </div>
  );
};

export default About;
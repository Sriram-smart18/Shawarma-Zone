import SafeImage from '../common/SafeImage';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <span className="hero-badge">100% Fresh & Authentic</span>
          <h1 className="hero-title">
            Fresh Shawarmas & <br/> Thick Shakes <span className="highlight">Delivered Hot</span>
          </h1>
          <p className="hero-desc">
            Experience the authentic taste of middle-eastern shawarma mixed with local flavors. 
            Prepared fresh daily.
          </p>
          <div className="hero-actions">
            <a href="#menu" className="btn btn-primary btn-lg">Order Now</a>
            <a href="#reviews" className="btn btn-secondary btn-lg">View Reviews</a>
          </div>
        </div>
        
        <div className="hero-image-wrapper">
          <div className="hero-image-glow"></div>
          <SafeImage 
            src="/src/assets/images/hero_shawarma.png" 
            alt="Delicious Chicken Shawarma" 
            category="Shawarma"
            className="hero-image"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;

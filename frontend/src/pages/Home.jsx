
import {
  ArrowRight, Leaf, Droplets, CloudSun, FlaskConical,
  ShieldCheck, TrendingUp, Sprout, CheckCircle2,
  Wheat, Sun, Tractor
} from "lucide-react";

const services = [
  {
    icon: <Sprout />,
    title: "Crop Recommendation",
    description: "Find suitable crops based on your soil and environmental details."
  },
  {
    icon: <FlaskConical />,
    title: "Soil Analysis",
    description: "Understand important soil parameters like N, P, K and pH."
  },
  {
    icon: <CloudSun />,
    title: "Weather Information",
    description: "Check weather conditions before planning your cultivation."
  },
  {
    icon: <Droplets />,
    title: "Farming Guidance",
    description: "Explore basic irrigation and cultivation guidance."
  }
];

const crops = [
  {
    name: "Rice",
    telugu: "వరి",
    image: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=700",
    description: "An important food crop grown in suitable water conditions."
  },
  {
    name: "Maize",
    telugu: "మొక్కజొన్న",
    image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=700",
    description: "A versatile crop used for food, feed and other products."
  },
  {
    name: "Cotton",
    telugu: "పత్తి",
    image: "https://images.unsplash.com/photo-1594911772126-6a2a7e7a4e4a?w=700",
    description: "An important commercial crop used in the textile industry."
  }
];

export default function Home() {
  return (
    <>
      <section className="hero" id="home">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <span className="eyebrow"><Leaf size={16} /> SMART AGRICULTURE PLATFORM</span>
          <h1>Grow Smarter.<br /><span>Harvest Better.</span></h1>
          <p>
            Make informed farming decisions with soil-based crop suggestions
            and simple agricultural guidance.
          </p>
          <div className="hero-actions">
            <a href="#recommend" className="primary-btn">
              Explore Crop Recommendation <ArrowRight size={18} />
            </a>
            <a href="#about" className="secondary-btn">Learn More</a>
          </div>
          <div className="hero-trust">
            <span><CheckCircle2 size={17} /> Easy to use</span>
            <span><CheckCircle2 size={17} /> Farmer friendly</span>
            <span><CheckCircle2 size={17} /> Simple guidance</span>
          </div>
        </div>
        <div className="hero-note">
          <Sprout size={22} />
          <div><strong>Better decisions start here</strong><small>Technology for modern farming</small></div>
        </div>
      </section>

      <section className="intro section" id="about">
        <div className="section-label">WELCOME TO SMARTCROP</div>
        <h2>Technology that supports<br /><span>better farming decisions.</span></h2>
        <p className="section-description">
          SmartCrop is a simple agriculture support platform designed to help
          farmers explore crop options using soil and environmental information.
        </p>
        <div className="benefit-row">
          <div><ShieldCheck /><strong>Easy guidance</strong><small>Understand your farm inputs</small></div>
          <div><TrendingUp /><strong>Smarter planning</strong><small>Explore crop options</small></div>
          <div><Leaf /><strong>Farmer focused</strong><small>Simple digital experience</small></div>
        </div>
      </section>

      <section className="services section" id="services">
        <div className="section-label">WHAT WE OFFER</div>
        <h2>Our <span>Services</span></h2>
        <p className="section-description">Useful tools to support your cultivation journey.</p>
        <div className="service-grid">
          {services.map((service, index) => (
            <article className="service-card" key={service.title}>
              <div className="service-icon">{service.icon}</div>
              <span className="service-number">0{index + 1}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="#recommend">Explore <ArrowRight size={16} /></a>
            </article>
          ))}
        </div>
      </section>

      <section className="recommend-banner" id="recommend">
        <div className="recommend-icon"><Wheat size={34} /></div>
        <div>
          <span>START YOUR FARMING JOURNEY</span>
          <h2>Find crop options for your soil.</h2>
          <p>Enter your soil details and explore suitable crop options.</p>
        </div>
        <a href="/soil-form" className="primary-btn">Get Started <ArrowRight size={18} /></a>
      </section>

      <section className="crops section" id="crops">
        <div className="section-label">POPULAR CROPS</div>
        <h2>Explore <span>Crop Information</span></h2>
        <p className="section-description">
          Learn about commonly cultivated crops and their basic requirements.
        </p>
        <div className="crop-grid">
          {crops.map((crop) => (
            <article className="crop-card" key={crop.name}>
              <img src={crop.image} alt={`${crop.name} crop`} />
              <div className="crop-info">
                <span>{crop.telugu}</span>
                <h3>{crop.name}</h3>
                <p>{crop.description}</p>
                <a href="#recommend">View details <ArrowRight size={16} /></a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="why section">
        <div className="why-image">
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1000"
            alt="Green agricultural fields"
          />
          <div className="image-caption"><Sun /><span>Supporting modern agriculture</span></div>
        </div>
        <div className="why-content">
          <div className="section-label">WHY SMARTCROP?</div>
          <h2>Make every farming decision <span>more informed.</span></h2>
          <p>Our goal is to make basic agricultural information easier to understand and access.</p>
          <ul>
            <li><CheckCircle2 /> Simple soil information entry</li>
            <li><CheckCircle2 /> Easy-to-understand crop options</li>
            <li><CheckCircle2 /> Farmer-friendly interface</li>
            <li><CheckCircle2 /> Accessible on mobile and desktop</li>
          </ul>
        </div>
      </section>

      <footer className="footer" id="contact">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="brand">
              <span className="brand-icon"><Sprout size={25} /></span>
              <span>Smart<span className="brand-green">Crop</span></span>
            </a>
            <p>Smart technology for better agricultural decisions.</p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#services">Services</a>
            <a href="#crops">Crops</a>
          </div>
          <div>
            <h4>Contact</h4>
            <p>SmartCrop Agriculture Project</p>
            <p>Email: support@smartcrop.example</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 SmartCrop. Mini Project.</span>
          <span>Growing a smarter future 🌱</span>
        </div>
      </footer>
    </>
  );
}

import InstagramIcon from '../ui/InstagramIcon';
import { useAppContext } from '../../context/AppContext';
import igPost1 from '../../assets/images/instagram/ig-post-1.jpg';
import igPost2 from '../../assets/images/instagram/ig-post-2.jpg';
import igPost3 from '../../assets/images/instagram/ig-post-3.jpg';
import igPost4 from '../../assets/images/instagram/ig-post-4.jpg';
import './InstagramSection.css';

const posts = [
  { src: igPost1, alt: 'Chicken Shawarma close-up' },
  { src: igPost2, alt: 'Premium thick shake' },
  { src: igPost3, alt: 'Gourmet burger' },
  { src: igPost4, alt: 'Fresh mint mojito' },
];

const InstagramSection = () => {
  const { settings } = useAppContext();
  const igUrl = settings?.instagramUrl || 'https://www.instagram.com/shawarmazone___';

  return (
    <section className="ig-section" id="instagram" aria-label="Instagram Feed">
      <div className="ig-wrapper">
        {/* ── Brand header ── */}
        <div className="ig-header">
          <div className="ig-brand">
            <span className="ig-icon-ring">
              <InstagramIcon size={28} className="ig-icon-svg" />
            </span>
            <div className="ig-brand-text">
              <h2 className="ig-handle">@shawarmazone___</h2>
              <p className="ig-tagline">Fresh bites. Real flavors. Follow for daily drops 🔥</p>
            </div>
          </div>

          <a
            href={igUrl}
            target="_blank"
            rel="noreferrer"
            className="ig-follow-btn"
            aria-label="Follow Shawarma Zone on Instagram"
          >
            <InstagramIcon size={16} color="white" />
            Follow Us
          </a>
        </div>

        {/* ── Photo grid ── */}
        <div className="ig-grid">
          {posts.map((post, i) => (
            <a
              key={i}
              href={igUrl}
              target="_blank"
              rel="noreferrer"
              className="ig-card"
              aria-label={`View ${post.alt} on Instagram`}
            >
              <img
                src={post.src}
                alt={post.alt}
                className="ig-card-img"
                loading="lazy"
                decoding="async"
              />
              <div className="ig-card-overlay">
                <InstagramIcon size={22} color="white" />
              </div>
            </a>
          ))}
        </div>

        {/* ── Bottom CTA ── */}
        <div className="ig-footer">
          <p className="ig-footer-text">
            Tag us <strong>@shawarmazone___</strong> and get featured! 🌯
          </p>
        </div>
      </div>
    </section>
  );
};

export default InstagramSection;

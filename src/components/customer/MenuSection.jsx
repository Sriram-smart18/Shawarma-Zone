import { Link } from 'react-router-dom';
import FoodCard from './FoodCard';
import ComboCard from './ComboCard';
import './MenuSection.css';

const MenuSection = ({ category, items, isCombo = false }) => {
  if (!items || items.length === 0) return null;

  const previewItems = items.slice(0, 3);
  const hasMore = items.length > 3;
  const categorySlug = category.replace(/\s+/g, '-').toLowerCase();

  return (
    <section className="menu-section" id={`category-${categorySlug}`} aria-label={category}>
      <h2 className="section-title">{category}</h2>

      <div className={isCombo ? "menu-section-list combo-showcase-grid" : "menu-section-list"}>
        {previewItems.map((item) =>
          isCombo ? (
            <ComboCard
              key={item.id}
              combo={item}
              showImage={true}
            />
          ) : (
            <FoodCard
              key={item.id}
              item={item}
              showImage={true}
              priority={true}
            />
          )
        )}
      </div>

      {hasMore && (
        <div className="menu-section-more">
          <Link to={`/category/${categorySlug}`} className="view-more-btn">
            View all {category} →
          </Link>
        </div>
      )}
    </section>
  );
};

export default MenuSection;

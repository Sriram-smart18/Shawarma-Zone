import { Plus } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { getLocalImage } from '../../utils/imageRegistry';
import SafeImage from '../common/SafeImage';
import './FoodCard.css';

/**
 * FoodCard — used on both homepage (showImage=true) and category pages (showImage=false).
 * Checks image availability synchronously so the image column is never rendered
 * if the asset doesn't exist in the registry — preventing blank gray boxes.
 */
const FoodCard = ({ item, priority = false, showImage = true }) => {
  const { addToCart } = useAppContext();
  const isSoldOut = item.status === 'Sold Out';

  // Only render image column if showImage AND the asset actually exists in registry
  const hasAsset = showImage && !!getLocalImage(item.image);

  return (
    <div className={`food-card${isSoldOut ? ' sold-out' : ''}${hasAsset ? ' has-image' : ''}`}>
      {hasAsset && (
        <div className="food-card-img-col">
          <SafeImage
            src={item.image}
            alt={item.name}
            category={item.categoryId}
            priority={priority}
            className="food-card-img-wrap"
          />
        </div>
      )}

      <div className="food-card-body">
        <div className="food-card-top">
          <span className="food-card-name">{item.name}</span>
          <span className="food-card-price">₹{item.price}</span>
        </div>

        {hasAsset && item.description && (
          <p className="food-card-desc">{item.description}</p>
        )}

        {item.status && item.status !== 'Available' && (
          <span className={`food-status-tag ${item.status.replace(/\s+/g, '-').toLowerCase()}`}>
            {item.status}
          </span>
        )}

        <div className="food-card-actions">
          <button
            className="btn-add-item"
            onClick={() => addToCart(item)}
            disabled={isSoldOut}
            aria-label={`Add ${item.name} to cart`}
          >
            <Plus size={13} strokeWidth={2.5} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;

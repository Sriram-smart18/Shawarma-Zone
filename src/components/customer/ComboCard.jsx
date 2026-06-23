import { Plus } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { getLocalImage } from '../../utils/imageRegistry';
import SafeImage from '../common/SafeImage';
import './ComboCard.css';

/**
 * ComboCard — Redesigned for PREMIUM FOOD COMBO SHOWCASE.
 */
const ComboCard = ({ combo, showImage = true }) => {
  const { addToCart } = useAppContext();
  const isSoldOut = combo.status === 'Sold Out';
  const savings = combo.originalPrice - combo.price;

  const hasAsset = showImage && !!getLocalImage(combo.image);

  return (
    <div className={`combo-card${isSoldOut ? ' sold-out' : ''}${hasAsset ? ' has-image' : ' no-image'}`}>
      {hasAsset && (
        <div className="combo-card-img-col">
          <SafeImage
            src={combo.image}
            alt={combo.name}
            category="Combo Offers"
            className="combo-card-img-wrap"
          />
          {savings > 0 && !isSoldOut && (
            <span className="combo-save-floating-badge">SAVE ₹{savings}</span>
          )}
        </div>
      )}

      <div className="combo-card-body">
        <div className="combo-card-top">
          <span className="combo-card-name">{combo.name}</span>
          {savings > 0 && !isSoldOut && !hasAsset && (
            <span className="combo-save-badge">SAVE ₹{savings}</span>
          )}
        </div>

        {showImage ? (
          <ul className="combo-card-items-list combo-card-desc">
            {combo.description.split('+').map((item, idx) => (
              <li key={idx} className="combo-card-item">
                <span className="combo-item-bullet">•</span>
                <span className="combo-item-text">{item.trim()}</span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="combo-card-items-inline">
            {combo.description.split('+').map(item => item.trim()).join(' • ')}
          </div>
        )}

        <div className="combo-card-footer">
          <div className="combo-pricing">
            <span className="combo-price">₹{combo.price}</span>
            {combo.originalPrice && (
              <span className="combo-original">₹{combo.originalPrice}</span>
            )}
          </div>
          <button
            className="btn-add-item"
            onClick={() => addToCart({ ...combo })}
            disabled={isSoldOut}
            aria-label={`Add ${combo.name} to cart`}
          >
            <Plus size={13} strokeWidth={2.5} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ComboCard;

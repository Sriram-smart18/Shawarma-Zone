import { Star } from 'lucide-react';
import './ReviewCard.css';

const ReviewCard = ({ review }) => {
  return (
    <div className="review-card card">
      <div className="review-stars">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            size={16} 
            fill={i < review.rating ? "var(--accent-yellow)" : "none"} 
            color={i < review.rating ? "var(--accent-yellow)" : "var(--border-color)"} 
          />
        ))}
      </div>
      <p className="review-text">"{review.text}"</p>
      <div className="review-author">- {review.customerName}</div>
    </div>
  );
};

export default ReviewCard;

import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import FoodCard from '../components/customer/FoodCard';
import ComboCard from '../components/customer/ComboCard';
import { useAppContext } from '../context/AppContext';
import './CategoryPage.css';

const CategoryPage = () => {
  const { categoryId } = useParams();
  const { menuItems, combos, categories } = useAppContext();

  const decodedCategory = categoryId
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  const actualCategory = categories.find(
    c => c.toLowerCase() === decodedCategory.toLowerCase()
  ) || decodedCategory;

  const isCombo = actualCategory.toLowerCase() === 'combo offers';

  const items = isCombo
    ? combos.filter(c => c.status !== 'Hidden')
    : menuItems.filter(item => item.categoryId === actualCategory && item.status !== 'Hidden');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [categoryId]);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-primary)' }}>
      <Navbar />

      <main style={{ paddingTop: '80px', paddingBottom: '60px' }}>
        <div className="container">

          <Link
            to="/"
            className="category-back-btn"
          >
            <ArrowLeft size={16} />
            Back to Menu
          </Link>

          <div className="category-page-header">
            <h1 className="category-page-title">{actualCategory}</h1>
            <p className="category-page-subtitle">
              {items.length} item{items.length !== 1 ? 's' : ''} available
            </p>
          </div>

          {items.length === 0 ? (
            <div className="category-empty">
              <p>No items found in this category.</p>
            </div>
          ) : (
            <div className="category-item-list">
              {items.map(item =>
                isCombo ? (
                  <ComboCard key={item.id} combo={item} showImage={false} />
                ) : (
                  <FoodCard key={item.id} item={item} showImage={false} />
                )
              )}
            </div>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CategoryPage;

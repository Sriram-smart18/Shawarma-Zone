import { useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/customer/Hero';
import MenuSection from '../components/customer/MenuSection';
import ReviewCard from '../components/customer/ReviewCard';
import InstagramSection from '../components/customer/InstagramSection';
import WhatsAppCart from '../components/customer/WhatsAppCart';
import { useAppContext } from '../context/AppContext';

const Home = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { menuItems, combos, categories, reviews } = useAppContext();

  const visibleMenuItems = menuItems.filter(item => item.status !== 'Hidden');
  const visibleCombos    = combos.filter(combo => combo.status !== 'Hidden');

  return (
    <div className="flex-col" style={{ minHeight: '100vh' }}>
      <Navbar toggleCart={() => setIsCartOpen(true)} />

      <main>
        <Hero />

        {/* ── All menu categories ── */}
        <section className="section" id="menu">
          <div className="container">
            {categories
              .filter(cat => cat !== 'Combo Offers')
              .map(category => (
                <MenuSection
                  key={category}
                  category={category}
                  items={visibleMenuItems.filter(i => i.categoryId === category)}
                />
              ))}
          </div>
        </section>

        {/* ── Combo Offers ── */}
        {visibleCombos.length > 0 && (
          <section className="section" id="combos">
            <div className="container">
              <MenuSection
                category="Combo Offers"
                items={visibleCombos}
                isCombo={true}
              />
            </div>
          </section>
        )}

        {/* ── Reviews ── */}
        {reviews.length > 0 && (
          <section className="section" id="reviews">
            <div className="container">
              <h2 className="section-title">What Our Customers Say</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
                {reviews.map(review => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            </div>
          </section>
        )}

        <InstagramSection />
      </main>

      <Footer />
      <WhatsAppCart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
};

export default Home;

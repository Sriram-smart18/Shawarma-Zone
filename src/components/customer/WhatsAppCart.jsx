import { useState } from 'react';
import { X, Plus, Minus, Send } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import './WhatsAppCart.css';

const WhatsAppCart = ({ isOpen, onClose }) => {
  const { cart, updateCartQuantity, clearCart, settings } = useAppContext();
  const [formData, setFormData] = useState({ name: '', phone: '', address: '', notes: '' });

  const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleOrder = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    let orderText = `Hello Vinay,\n\nNew Order from Shawarma Zone\n\n`;
    orderText += `Customer Name: ${formData.name}\n`;
    orderText += `Phone: ${formData.phone}\n`;
    orderText += `Address: ${formData.address}\n\n`;
    
    orderText += `Ordered Items:\n`;
    cart.forEach(item => {
      orderText += `* ${item.name} x${item.quantity}\n`;
    });
    
    orderText += `\nSubtotal: ₹${totalAmount}`;
    
    if (formData.notes) {
      orderText += `\n\nNotes:\n${formData.notes}`;
    }

    const encodedText = encodeURIComponent(orderText);
    const whatsappUrl = `https://wa.me/${settings.whatsappNumber}?text=${encodedText}`;
    
    window.open(whatsappUrl, '_blank');
    clearCart();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="cart-overlay">
      <div className="cart-modal">
        <div className="cart-header">
          <h2>Your Order</h2>
          <button className="btn-icon" onClick={onClose}><X size={24} /></button>
        </div>

        {cart.length === 0 ? (
          <div className="cart-empty">
            <p>Your cart is empty.</p>
            <button className="btn btn-primary" onClick={onClose}>Browse Menu</button>
          </div>
        ) : (
          <div className="cart-content">
            <div className="cart-items">
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-info">
                    <h4>{item.name}</h4>
                    <span className="cart-item-price">₹{item.price * item.quantity}</span>
                  </div>
                  <div className="cart-item-actions">
                    <button onClick={() => updateCartQuantity(item.id, item.quantity - 1)}><Minus size={16} /></button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateCartQuantity(item.id, item.quantity + 1)}><Plus size={16} /></button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="cart-total">
              <span>Total:</span>
              <span>₹{totalAmount}</span>
            </div>

            <form className="cart-form" onSubmit={handleOrder}>
              <div className="form-group">
                <label className="label">Name *</label>
                <input required type="text" className="input" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="Your full name" />
              </div>
              <div className="form-group">
                <label className="label">Phone Number *</label>
                <input required type="tel" className="input" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} placeholder="Your phone number" />
              </div>
              <div className="form-group">
                <label className="label">Delivery Address *</label>
                <textarea required className="input" rows="2" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} placeholder="Complete delivery address"></textarea>
              </div>
              <div className="form-group">
                <label className="label">Special Instructions</label>
                <input type="text" className="input" value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} placeholder="Extra spicy, no mayo, etc." />
              </div>
              
              <button type="submit" className="btn btn-primary btn-checkout">
                <Send size={18} /> Place Order via WhatsApp
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default WhatsAppCart;

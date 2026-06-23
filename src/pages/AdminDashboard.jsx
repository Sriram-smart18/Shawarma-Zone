import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, RefreshCw, Settings as SettingsIcon, Package, Edit2, X, Save } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import SafeImage from '../components/common/SafeImage';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { 
    isAdminAuthenticated, 
    logoutAdmin, 
    menuItems, 
    updateMenuItems,
    combos,
    updateCombos,
    settings,
    updateSettings,
    categories
  } = useAppContext();
  
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('menu'); // 'menu' or 'settings'
  const [menuSubTab, setMenuSubTab] = useState('items'); // 'items' or 'combos'
  const [prevSettings, setPrevSettings] = useState(settings);
  const [localSettings, setLocalSettings] = useState(settings);
  const [editingItem, setEditingItem] = useState(null);
  const [modalData, setModalData] = useState({});

  if (settings !== prevSettings) {
    setPrevSettings(settings);
    setLocalSettings(settings);
  }

  useEffect(() => {
    if (!isAdminAuthenticated) {
      navigate('/admin');
    }
  }, [isAdminAuthenticated, navigate]);

  if (!isAdminAuthenticated) return null;

  const handleLogout = () => {
    logoutAdmin();
    navigate('/admin');
  };

  const openEditModal = (item, type) => {
    setEditingItem({ ...item, type });
    setModalData({ ...item });
  };

  const closeEditModal = () => {
    setEditingItem(null);
    setModalData({});
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (editingItem.type === 'item') {
      const updatedItems = menuItems.map(i => i.id === modalData.id ? { ...modalData } : i);
      updateMenuItems(updatedItems);
    } else {
      const updatedCombos = combos.map(i => i.id === modalData.id ? { ...modalData } : i);
      updateCombos(updatedCombos);
    }
    closeEditModal();
  };

  const toggleItemStatus = (id, currentStatus, type) => {
    const statusOrder = ['Available', 'Sold Out', 'Hidden'];
    const currentIndex = statusOrder.indexOf(currentStatus);
    const nextStatus = statusOrder[(currentIndex + 1) % statusOrder.length];
    
    if (type === 'item') {
      const updatedItems = menuItems.map(item => 
        item.id === id ? { ...item, status: nextStatus } : item
      );
      updateMenuItems(updatedItems);
    } else {
      const updatedCombos = combos.map(item => 
        item.id === id ? { ...item, status: nextStatus } : item
      );
      updateCombos(updatedCombos);
    }
  };

  const handleSaveSettings = (e) => {
    e.preventDefault();
    updateSettings(localSettings);
    alert('Settings saved successfully!');
  };

  const availableCount = menuItems.filter(i => i.status === 'Available').length;

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <h2>Admin<span>Zone</span></h2>
        </div>
        
        <nav className="admin-nav">
          <button 
            className={`admin-nav-item ${activeTab === 'menu' ? 'active' : ''}`}
            onClick={() => setActiveTab('menu')}
          >
            <Package size={20} /> Menu Management
          </button>
          <button 
            className={`admin-nav-item ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            <SettingsIcon size={20} /> Settings
          </button>
        </nav>
        
        <div className="admin-sidebar-footer">
          <button className="admin-nav-item text-muted" onClick={handleLogout}>
            <LogOut size={20} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-content">
        <header className="admin-header">
          <h1 className="text-2xl font-bold">
            {activeTab === 'menu' ? 'Menu Management' : 'Store Settings'}
          </h1>
          <div className="admin-header-actions">
            <a href="/" target="_blank" rel="noreferrer" className="btn btn-secondary">
              View Website
            </a>
          </div>
        </header>

        {activeTab === 'menu' && (
          <div className="admin-section">
            <div className="admin-stats grid grid-cols-1 sm:grid-cols-3 gap-md mb-xl">
              <div className="card p-md">
                <p className="text-secondary text-sm">Total Items</p>
                <h3 className="text-3xl font-bold">{menuItems.length}</h3>
              </div>
              <div className="card p-md">
                <p className="text-secondary text-sm">Available Now</p>
                <h3 className="text-3xl font-bold text-accent">{availableCount}</h3>
              </div>
              <div className="card p-md">
                <p className="text-secondary text-sm">Combos Active</p>
                <h3 className="text-3xl font-bold" style={{ color: 'var(--accent-orange)' }}>
                  {combos.filter(c => c.status !== 'Hidden').length}
                </h3>
              </div>
            </div>

            <div className="admin-sub-tabs flex gap-sm mb-lg">
              <button 
                className={`btn ${menuSubTab === 'items' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setMenuSubTab('items')}
              >
                Menu Items
              </button>
              <button 
                className={`btn ${menuSubTab === 'combos' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setMenuSubTab('combos')}
              >
                Combo Offers
              </button>
            </div>

            <div className="card admin-table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>{menuSubTab === 'items' ? 'Category' : 'Description'}</th>
                    <th>Price</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {(menuSubTab === 'items' ? menuItems : combos).map(item => (
                    <tr key={item.id} className={(item.status === 'Sold Out' || item.status === 'Hidden') ? 'row-disabled' : ''}>
                      <td>
                        <div className="flex items-center gap-sm">
                          <SafeImage 
                            src={item.image} 
                            alt={item.name} 
                            category={menuSubTab === 'items' ? item.categoryId : 'Combo Offers'}
                            className="admin-item-img" 
                          />
                          <span className="font-semibold">{item.name}</span>
                        </div>
                      </td>
                      <td>
                        {menuSubTab === 'items' ? (
                          <span className="admin-badge neutral">{item.categoryId}</span>
                        ) : (
                          <span className="text-sm text-secondary truncate" style={{ maxWidth: '200px', display: 'block' }}>
                            {item.description}
                          </span>
                        )}
                      </td>
                      <td className="font-semibold">₹{item.price}</td>
                      <td>
                        <span className={`admin-badge ${item.status?.replace(' ', '-').toLowerCase() || 'available'}`}>
                          {item.status || 'Available'}
                        </span>
                      </td>
                      <td>
                        <div className="flex gap-xs">
                          <button 
                            className="btn btn-secondary btn-sm"
                            onClick={() => openEditModal(item, menuSubTab === 'items' ? 'item' : 'combo')}
                            title="Edit Details"
                          >
                            <Edit2 size={14} />
                          </button>
                          <button 
                            className="btn btn-secondary btn-sm"
                            onClick={() => toggleItemStatus(item.id, item.status || 'Available', menuSubTab === 'items' ? 'item' : 'combo')}
                            title="Quick Toggle Status"
                          >
                            <RefreshCw size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="admin-section">
            <div className="card p-lg" style={{ maxWidth: '600px' }}>
              <h3 className="text-xl font-bold mb-md">Contact & Social Info</h3>
              <form onSubmit={handleSaveSettings} className="flex-col gap-md">
                <div className="form-group">
                  <label className="label">WhatsApp Number (with country code, no +)</label>
                  <input 
                    type="text" 
                    className="input" 
                    value={localSettings.whatsappNumber}
                    onChange={e => setLocalSettings({...localSettings, whatsappNumber: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="label">Phone Display</label>
                  <input 
                    type="text" 
                    className="input" 
                    value={localSettings.phone}
                    onChange={e => setLocalSettings({...localSettings, phone: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label className="label">Instagram URL</label>
                  <input 
                    type="url" 
                    className="input" 
                    value={localSettings.instagramUrl}
                    onChange={e => setLocalSettings({...localSettings, instagramUrl: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label className="label">Physical Address</label>
                  <input 
                    type="text" 
                    className="input" 
                    value={localSettings.address}
                    onChange={e => setLocalSettings({...localSettings, address: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label className="label">Working Hours</label>
                  <input 
                    type="text" 
                    className="input" 
                    value={localSettings.workingHours}
                    onChange={e => setLocalSettings({...localSettings, workingHours: e.target.value})}
                  />
                </div>
                <div className="mt-md">
                  <button type="submit" className="btn btn-primary">Save Settings</button>
                </div>
              </form>
            </div>
          </div>
        )}

      </main>

      {/* Edit Modal */}
      {editingItem && (
        <div className="modal-overlay">
          <div className="modal-content card">
            <div className="modal-header">
              <h3>Edit {editingItem.type === 'item' ? 'Menu Item' : 'Combo'}</h3>
              <button className="btn-icon" onClick={closeEditModal}><X size={20} /></button>
            </div>
            <form onSubmit={handleSaveEdit} className="modal-form">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                <div className="form-group">
                  <label className="label">Name</label>
                  <input 
                    type="text" 
                    className="input" 
                    value={modalData.name} 
                    onChange={e => setModalData({...modalData, name: e.target.value})}
                    required 
                  />
                </div>
                <div className="form-group">
                  <label className="label">Price (₹)</label>
                  <input 
                    type="number" 
                    className="input" 
                    value={modalData.price} 
                    onChange={e => setModalData({...modalData, price: parseInt(e.target.value)})}
                    required 
                  />
                </div>
                {editingItem.type === 'combo' && (
                  <div className="form-group">
                    <label className="label">Original Price (₹)</label>
                    <input 
                      type="number" 
                      className="input" 
                      value={modalData.originalPrice} 
                      onChange={e => setModalData({...modalData, originalPrice: parseInt(e.target.value)})}
                      required 
                    />
                  </div>
                )}
                {editingItem.type === 'item' && (
                  <div className="form-group">
                    <label className="label">Category</label>
                    <select 
                      className="input" 
                      value={modalData.categoryId} 
                      onChange={e => setModalData({...modalData, categoryId: e.target.value})}
                    >
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                )}
                <div className="form-group">
                  <label className="label">Status</label>
                  <select 
                    className="input" 
                    value={modalData.status} 
                    onChange={e => setModalData({...modalData, status: e.target.value})}
                  >
                    <option value="Available">Available</option>
                    <option value="Sold Out">Sold Out</option>
                    <option value="Hidden">Hidden</option>
                  </select>
                </div>
                <div className="form-group md:col-span-2">
                  <label className="label">Image Path / URL</label>
                  <div className="flex gap-md items-center">
                    <div style={{ width: '80px', height: '80px', flexShrink: 0, borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                      <SafeImage 
                        src={modalData.image} 
                        alt="Preview" 
                        category={editingItem.type === 'item' ? modalData.categoryId : 'Combo Offers'}
                      />
                    </div>
                    <input 
                      type="text" 
                      className="input" 
                      value={modalData.image} 
                      onChange={e => setModalData({...modalData, image: e.target.value})}
                      required 
                      style={{ flex: 1 }}
                    />
                  </div>
                </div>
                <div className="form-group md:col-span-2">
                  <label className="label">Description</label>
                  <textarea 
                    className="input" 
                    rows="3"
                    value={modalData.description} 
                    onChange={e => setModalData({...modalData, description: e.target.value})}
                    required 
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={closeEditModal}>Cancel</button>
                <button type="submit" className="btn btn-primary flex items-center gap-xs">
                  <Save size={16} /> Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;

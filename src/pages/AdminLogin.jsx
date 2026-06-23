import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { loginAdmin } = useAppContext();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (loginAdmin(username, password)) {
      navigate('/admin/dashboard');
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="container" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="card" style={{ padding: 'var(--spacing-xl)', width: '100%', maxWidth: '400px' }}>
        <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-xl)' }}>
          <div style={{ display: 'inline-flex', padding: 'var(--spacing-md)', backgroundColor: 'var(--bg-tertiary)', borderRadius: '50%', marginBottom: 'var(--spacing-md)' }}>
            <Lock size={32} color="var(--accent-orange)" />
          </div>
          <h1 className="text-2xl font-bold">Admin Login</h1>
          <p className="text-secondary">Shawarma Zone Management</p>
        </div>

        {error && (
          <div style={{ backgroundColor: 'rgba(231, 76, 60, 0.1)', color: 'var(--accent-red)', padding: 'var(--spacing-sm)', borderRadius: 'var(--radius-md)', marginBottom: 'var(--spacing-md)', textAlign: 'center' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
          <div className="form-group">
            <label className="label">Username</label>
            <input 
              type="text" 
              className="input" 
              value={username}
              onChange={e => setUsername(e.target.value)}
              placeholder="Enter admin username"
              required
            />
          </div>
          <div className="form-group">
            <label className="label">Password</label>
            <input 
              type="password" 
              className="input" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ marginTop: 'var(--spacing-md)', width: '100%' }}>
            Login
          </button>
        </form>
        
        <div style={{ marginTop: 'var(--spacing-lg)', textAlign: 'center' }}>
          <a href="/" className="text-sm text-secondary" style={{ textDecoration: 'underline' }}>&larr; Back to Website</a>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;

import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './AdminLogin.css';

const AdminLogin = ({ url }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // SAXIDDA: Waxaan isticmaalnay backticks (``) si url variable-ka u shaqeeyo
            const response = await axios.post("http://localhost:4000/api/admin/login", {
                email,
                password
            });

            if (response.data.success) {
                // Kaydi Token-ka iyo xogta Admin-ka
                localStorage.setItem('adminToken', response.data.token);
                localStorage.setItem('adminName', response.data.admin.username);
                
                // Tani waxay muhiim u tahay in App.jsx uu garto in Token la helay
                window.location.reload(); 
                
                // Halkan navigate laga yaabaa inuusan loo baahneyn reload dartiis 
                // laakiin waa ku sii jirayaa ammaan ahaan
                navigate('/add'); 
            }
        } catch (err) {
            setError(err.response?.data?.message || "Email ama Password waa khalad");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-wrapper">
            <div className="login-card">
                <h2>Admin Panel</h2>
                <p>Fadlan geli xogtaada si aad u gasho</p>
                
                {error && <div className="error-msg">{error}</div>}
                
                <form onSubmit={handleLogin}>
                    <div className="input-group">
                        <label>Email Address</label>
                        <input 
                            type="email" 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                            placeholder="admin@example.com"
                            required 
                        />
                    </div>
                    
                    <div className="input-group">
                        <label>Password</label>
                        <input 
                            type="password" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            placeholder="••••••••"
                            required 
                        />
                    </div>
                    
                    <button type="submit" disabled={loading} className="login-btn">
                        {loading ? "Wuu xaqiijinayaa..." : "Soo Gal"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AdminLogin;
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { authApi } from '../../services/api';
import { Barbell, Eye, EyeSlash } from '@phosphor-icons/react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await authApi.login({ email, password });
      if (res.data.success) {
        login(res.data.data);
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center px-4"
      style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1770513649465-2c60c8039806?w=1920&q=60)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="absolute inset-0 bg-black/80" />
      <div data-testid="login-form" className="relative z-10 w-full max-w-md bg-[#111111]/95 backdrop-blur-xl border border-white/10 p-8">
        <div className="flex items-center gap-3 mb-8">
          <Barbell weight="fill" size={32} className="text-[#FF3B30]" />
          <h1 className="font-heading text-4xl tracking-widest text-white">IRONTRACK</h1>
        </div>
        <h2 className="font-heading text-2xl tracking-wider text-white mb-1">Welcome Back</h2>
        <p className="text-gray-500 text-sm mb-6">Sign in to continue your training</p>

        {error && <div data-testid="login-error" className="bg-[#FF3B30]/10 border border-[#FF3B30]/30 text-[#FF3B30] text-sm px-4 py-3 mb-4">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-2 block">Email</label>
            <input data-testid="login-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#0A0A0A] border border-white/10 rounded-sm text-white placeholder-gray-600 focus:border-[#FF3B30] focus:ring-1 focus:ring-[#FF3B30] px-4 py-3 outline-none transition-colors"
              placeholder="your@email.com" required />
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-2 block">Password</label>
            <div className="relative">
              <input data-testid="login-password" type={showPw ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#0A0A0A] border border-white/10 rounded-sm text-white placeholder-gray-600 focus:border-[#FF3B30] focus:ring-1 focus:ring-[#FF3B30] px-4 py-3 outline-none transition-colors pr-12"
                placeholder="Enter password" required />
              <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white">
                {showPw ? <EyeSlash size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>
          <button data-testid="login-submit" type="submit" disabled={loading}
            className="w-full bg-[#FF3B30] text-white uppercase tracking-widest font-heading text-lg rounded-sm px-8 py-4 hover:bg-[#E0352B] transition-colors active:scale-95 disabled:opacity-50">
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="text-center text-gray-500 text-sm mt-6">
          Don't have an account?{' '}
          <Link to="/register" data-testid="go-to-register" className="text-[#FF3B30] hover:text-[#E0352B] transition-colors">Create Account</Link>
        </p>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { authApi } from '../../services/api';
import { Barbell } from '@phosphor-icons/react';

export default function Register() {
  const [form, setForm] = useState({ email: '', password: '', firstName: '', lastName: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await authApi.register(form);
      if (res.data.success) {
        login(res.data.data);
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center px-4"
      style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1770513649465-2c60c8039806?w=1920&q=60)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="absolute inset-0 bg-black/80" />
      <div data-testid="register-form" className="relative z-10 w-full max-w-md bg-[#111111]/95 backdrop-blur-xl border border-white/10 p-8">
        <div className="flex items-center gap-3 mb-8">
          <Barbell weight="fill" size={32} className="text-[#FF3B30]" />
          <h1 className="font-heading text-4xl tracking-widest text-white">IRONTRACK</h1>
        </div>
        <h2 className="font-heading text-2xl tracking-wider text-white mb-1">Create Account</h2>
        <p className="text-gray-500 text-sm mb-6">Start tracking your gains today</p>

        {error && <div data-testid="register-error" className="bg-[#FF3B30]/10 border border-[#FF3B30]/30 text-[#FF3B30] text-sm px-4 py-3 mb-4">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-2 block">First Name</label>
              <input data-testid="register-firstname" type="text" value={form.firstName} onChange={update('firstName')}
                className="w-full bg-[#0A0A0A] border border-white/10 rounded-sm text-white placeholder-gray-600 focus:border-[#FF3B30] focus:ring-1 focus:ring-[#FF3B30] px-4 py-3 outline-none" placeholder="John" required />
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-2 block">Last Name</label>
              <input data-testid="register-lastname" type="text" value={form.lastName} onChange={update('lastName')}
                className="w-full bg-[#0A0A0A] border border-white/10 rounded-sm text-white placeholder-gray-600 focus:border-[#FF3B30] focus:ring-1 focus:ring-[#FF3B30] px-4 py-3 outline-none" placeholder="Doe" />
            </div>
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-2 block">Email</label>
            <input data-testid="register-email" type="email" value={form.email} onChange={update('email')}
              className="w-full bg-[#0A0A0A] border border-white/10 rounded-sm text-white placeholder-gray-600 focus:border-[#FF3B30] focus:ring-1 focus:ring-[#FF3B30] px-4 py-3 outline-none" placeholder="your@email.com" required />
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-2 block">Password</label>
            <input data-testid="register-password" type="password" value={form.password} onChange={update('password')}
              className="w-full bg-[#0A0A0A] border border-white/10 rounded-sm text-white placeholder-gray-600 focus:border-[#FF3B30] focus:ring-1 focus:ring-[#FF3B30] px-4 py-3 outline-none" placeholder="Min 6 characters" required />
          </div>
          <button data-testid="register-submit" type="submit" disabled={loading}
            className="w-full bg-[#FF3B30] text-white uppercase tracking-widest font-heading text-lg rounded-sm px-8 py-4 hover:bg-[#E0352B] transition-colors active:scale-95 disabled:opacity-50">
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-gray-500 text-sm mt-6">
          Already have an account?{' '}
          <Link to="/login" data-testid="go-to-login" className="text-[#FF3B30] hover:text-[#E0352B] transition-colors">Sign In</Link>
        </p>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { userApi } from '../../services/api';
import { UserCircle, Crown } from '@phosphor-icons/react';

export default function Profile() {
  const { user, isPremium, logout } = useAuth();
  const [firstName, setFirstName] = useState(user?.firstName || '');
  const [lastName, setLastName] = useState(user?.lastName || '');
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await userApi.updateProfile({ firstName, lastName });
      const u = { ...user, firstName, lastName };
      localStorage.setItem('user', JSON.stringify(u));
      setMsg('Profile updated successfully!');
      setTimeout(() => setMsg(''), 3000);
    } catch { setMsg('Failed to update'); }
    setSaving(false);
  };

  return (
    <div data-testid="profile-page" className="space-y-6 max-w-2xl">
      <div>
        <span className="text-xs uppercase tracking-[0.2em] text-[#FF3B30]">Account</span>
        <h1 className="font-heading text-4xl tracking-widest text-white">Profile</h1>
      </div>

      <div className="bg-[#111111] border border-white/10 rounded-sm p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-[#FF3B30]/20 flex items-center justify-center">
            <UserCircle weight="fill" size={40} className="text-[#FF3B30]" />
          </div>
          <div>
            <h2 className="font-heading text-2xl tracking-wider">{user?.firstName} {user?.lastName}</h2>
            <p className="text-sm text-gray-400">{user?.email}</p>
            <div className="flex items-center gap-2 mt-1">
              {isPremium && <Crown weight="fill" size={14} className="text-[#FFD60A]" />}
              <span className={`text-xs uppercase tracking-widest px-2 py-0.5 rounded-sm ${isPremium ? 'bg-[#FFD60A]/20 text-[#FFD60A]' : 'bg-white/5 text-gray-400'}`}>
                {user?.subscriptionTier}
              </span>
            </div>
          </div>
        </div>

        {msg && <div className="bg-[#34C759]/10 border border-[#34C759]/30 text-[#34C759] text-sm px-4 py-3 mb-4">{msg}</div>}

        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-2 block">First Name</label>
              <input data-testid="profile-firstname" value={firstName} onChange={e => setFirstName(e.target.value)}
                className="w-full bg-[#0A0A0A] border border-white/10 rounded-sm text-white px-4 py-3 outline-none focus:border-[#FF3B30]" />
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-2 block">Last Name</label>
              <input data-testid="profile-lastname" value={lastName} onChange={e => setLastName(e.target.value)}
                className="w-full bg-[#0A0A0A] border border-white/10 rounded-sm text-white px-4 py-3 outline-none focus:border-[#FF3B30]" />
            </div>
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-2 block">Email</label>
            <input value={user?.email} disabled className="w-full bg-[#0A0A0A]/50 border border-white/5 rounded-sm text-gray-500 px-4 py-3" />
          </div>
          <button data-testid="save-profile-btn" type="submit" disabled={saving}
            className="bg-[#FF3B30] text-white uppercase tracking-widest font-heading rounded-sm px-6 py-3 hover:bg-[#E0352B] transition-colors active:scale-95 disabled:opacity-50">
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>

      {!isPremium && (
        <div className="bg-gradient-to-r from-[#FFD60A]/10 to-[#FF3B30]/10 border border-[#FFD60A]/20 rounded-sm p-6">
          <div className="flex items-center gap-3 mb-3">
            <Crown weight="fill" size={24} className="text-[#FFD60A]" />
            <h3 className="font-heading text-xl tracking-wider text-[#FFD60A]">Go Premium</h3>
          </div>
          <p className="text-sm text-gray-300 mb-4">Unlock unlimited workouts, advanced analytics, and exclusive exercises.</p>
          <button data-testid="upgrade-btn" className="bg-[#FFD60A] text-black uppercase tracking-widest font-heading rounded-sm px-6 py-3 hover:bg-[#FFD60A]/90 transition-colors active:scale-95">
            Upgrade to Premium
          </button>
        </div>
      )}
    </div>
  );
}

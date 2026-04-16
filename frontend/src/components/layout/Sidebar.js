import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  House, Barbell, ListChecks, ChartLineUp, Trophy,
  UserCircle, SignOut, CaretLeft, CaretRight, Users, ListBullets, ChartBar,
  CalendarCheck, Copy, Fire
} from '@phosphor-icons/react';

const userLinks = [
  { to: '/dashboard', label: 'Dashboard', icon: House },
  { to: '/workouts', label: 'Workouts', icon: Barbell },
  { to: '/calendar', label: 'Calendar', icon: CalendarCheck },
  { to: '/exercises', label: 'Exercises', icon: ListChecks },
  { to: '/templates', label: 'Templates', icon: Copy },
  { to: '/progress', label: 'Progress', icon: ChartLineUp },
  { to: '/records', label: 'Records', icon: Trophy },
  { to: '/streaks', label: 'Streaks', icon: Fire },
  { to: '/profile', label: 'Profile', icon: UserCircle },
];

const adminLinks = [
  { to: '/admin', label: 'Admin Dashboard', icon: ChartBar },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/exercises', label: 'Exercises', icon: ListBullets },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const { user, logout, isAdmin } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <aside data-testid="sidebar" className={`${collapsed ? 'w-20' : 'w-64'} bg-[#0A0A0A] border-r border-white/10 h-screen sticky top-0 flex flex-col transition-all duration-150`}>
      <div className="flex items-center justify-between h-16 px-4 border-b border-white/10">
        {!collapsed && <h1 className="font-heading text-2xl tracking-widest text-[#FF3B30]">IRONTRACK</h1>}
        <button data-testid="sidebar-toggle" onClick={() => setCollapsed(!collapsed)} className="p-2 text-gray-400 hover:text-white transition-colors">
          {collapsed ? <CaretRight weight="bold" size={18} /> : <CaretLeft weight="bold" size={18} />}
        </button>
      </div>

      <nav className="flex-1 py-4 overflow-y-auto">
        <div className="px-3 mb-2">
          {!collapsed && <span className="text-xs uppercase tracking-[0.2em] text-[#FF3B30] px-3">Main</span>}
        </div>
        {userLinks.map(({ to, label, icon: Icon }) => {
          const active = location.pathname === to;
          return (
            <Link key={to} to={to} data-testid={`nav-${label.toLowerCase()}`}
              className={`flex items-center gap-3 mx-3 mb-1 px-3 py-2.5 rounded-sm transition-colors duration-150
                ${active ? 'bg-[#FF3B30]/10 text-[#FF3B30] border-l-2 border-[#FF3B30]' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
              <Icon weight={active ? 'fill' : 'bold'} size={20} />
              {!collapsed && <span className="text-sm font-medium">{label}</span>}
            </Link>
          );
        })}

        {isAdmin && (
          <>
            <div className="px-3 mt-6 mb-2">
              {!collapsed && <span className="text-xs uppercase tracking-[0.2em] text-[#FFD60A] px-3">Admin</span>}
            </div>
            {adminLinks.map(({ to, label, icon: Icon }) => {
              const active = location.pathname === to;
              return (
                <Link key={to} to={to} data-testid={`nav-admin-${label.toLowerCase().replace(' ', '-')}`}
                  className={`flex items-center gap-3 mx-3 mb-1 px-3 py-2.5 rounded-sm transition-colors duration-150
                    ${active ? 'bg-[#FFD60A]/10 text-[#FFD60A] border-l-2 border-[#FFD60A]' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
                  <Icon weight={active ? 'fill' : 'bold'} size={20} />
                  {!collapsed && <span className="text-sm font-medium">{label}</span>}
                </Link>
              );
            })}
          </>
        )}
      </nav>

      <div className="border-t border-white/10 p-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#FF3B30]/20 flex items-center justify-center text-[#FF3B30] font-heading text-lg">
            {user?.firstName?.[0] || 'U'}
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{user?.firstName} {user?.lastName}</p>
              <p className="text-xs text-gray-500 truncate">{user?.subscriptionTier}</p>
            </div>
          )}
          <button data-testid="logout-btn" onClick={handleLogout} className="p-2 text-gray-400 hover:text-[#FF3B30] transition-colors">
            <SignOut weight="bold" size={18} />
          </button>
        </div>
      </div>
    </aside>
  );
}

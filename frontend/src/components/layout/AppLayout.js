import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function AppLayout() {
  return (
    <div className="flex min-h-screen bg-[#0A0A0A]">
      <Sidebar />
      <main className="flex-1 overflow-x-hidden">
        <div className="px-6 sm:px-10 py-8 max-w-7xl">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

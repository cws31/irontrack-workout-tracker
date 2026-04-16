import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { authApi } from '../../services/api';

// REMINDER: DO NOT HARDCODE THE URL, OR ADD ANY FALLBACKS OR REDIRECT URLS, THIS BREAKS THE AUTH
export default function AuthCallback() {
  const hasProcessed = useRef(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  useEffect(() => {
    if (hasProcessed.current) return;
    hasProcessed.current = true;

    const hash = window.location.hash;
    const sessionId = hash.includes('session_id=') ? hash.split('session_id=')[1]?.split('&')[0] : null;

    if (!sessionId) {
      navigate('/login');
      return;
    }

    (async () => {
      try {
        const res = await authApi.googleSession(sessionId);
        if (res.data.success) {
          login(res.data.data);
          navigate('/dashboard', { replace: true });
        } else {
          navigate('/login');
        }
      } catch {
        navigate('/login');
      }
    })();
  }, [navigate, login]);

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
      <div className="text-center">
        <div className="w-full h-1 bg-[#111111] overflow-hidden max-w-xs mx-auto mb-4">
          <div className="h-full bg-[#FF3B30] animate-pulse w-1/2" />
        </div>
        <p className="text-gray-400 text-sm">Authenticating with Google...</p>
      </div>
    </div>
  );
}

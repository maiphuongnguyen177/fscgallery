'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function Header({ searchQuery, setSearchQuery }: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isLogged, setIsLogged] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setIsLogged(localStorage.getItem('fsc_admin_logged') === 'true');
    }
  }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem('fsc_admin_logged');
    setIsLogged(false);
    router.push('/');
  };

  const isAdminRoute = pathname.startsWith('/admin');

  return (
    <header className="header-bar">
      <div className="search-box">
        <svg className="search-icon" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input
          type="text"
          className="search-input"
          placeholder="Tìm prompt theo ngành, phong cách, bố cục..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="actions-row">
        <Link href="/favorites" className="btn btn-secondary">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: '6px' }}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
          Mục yêu thích
        </Link>

        {isAdminRoute ? (
          <Link href="/" className="btn btn-primary">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: '6px' }}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            User View
          </Link>
        ) : isLogged ? (
          <>
            <Link href="/admin" className="btn btn-primary">
              Admin CMS
            </Link>
            <button onClick={handleLogout} className="btn btn-secondary">
              Đăng xuất
            </button>
          </>
        ) : (
          <Link href="/login" className="btn btn-primary">
            Đăng nhập Admin
          </Link>
        )}
      </div>
    </header>
  );
}

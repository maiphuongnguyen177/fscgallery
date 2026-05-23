'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useToast } from '@/context/ToastContext';

export default function LoginPage() {
  const router = useRouter();
  const { showToast } = useToast();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Mock admin login
    if (email === 'admin' && password === 'admin') {
      setTimeout(() => {
        localStorage.setItem('fsc_admin_logged', 'true');
        showToast('Đăng nhập quản trị viên thành công!', 'success');
        router.push('/admin');
      }, 1000);
    } else {
      setTimeout(() => {
        setLoading(false);
        showToast('Sai tài khoản hoặc mật khẩu!', 'error');
      }, 1000);
    }
  };

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'radial-gradient(circle at top right, rgba(242,101,34,0.05), transparent), radial-gradient(circle at bottom left, rgba(0,48,135,0.05), transparent), #f8fafc',
      padding: '20px'
    }}>
      <div style={{
        maxWidth: '420px',
        width: '100%',
        background: '#fff',
        padding: '40px',
        borderRadius: 'var(--radius-xl)',
        border: '1px solid var(--border)',
        boxShadow: 'var(--shadow-lg)'
      }}>
        {/* Brand header */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <img src="/images/logo.png" alt="Logo" style={{ height: '48px', width: 'auto', marginBottom: '16px' }} />
          <h2 style={{ fontSize: '22px', fontWeight: 800, color: 'var(--secondary)' }}>
            FSC <span style={{ color: 'var(--primary)' }}>Gallery</span> CMS
          </h2>
          <p style={{ fontSize: '13.5px', color: 'var(--text2)', marginTop: '6px' }}>
            Đăng nhập hệ thống quản lý thư viện prompt
          </p>
        </div>

        {/* Login form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label" htmlFor="email">Tài khoản</label>
            <input 
              type="text" 
              id="email" 
              className="form-input" 
              placeholder="admin" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>

          <div className="form-group" style={{ margin: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <label className="form-label" htmlFor="password" style={{ margin: 0 }}>Mật khẩu</label>
              <Link href="/forgot-password" style={{ fontSize: '12px', color: 'var(--primary)', fontWeight: 600 }}>Quên mật khẩu?</Link>
            </div>
            <input 
              type="password" 
              id="password" 
              className="form-input" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: '100%', padding: '12px', fontSize: '14.5px', fontWeight: 700, marginTop: '8px' }}
            disabled={loading}
          >
            {loading ? 'Đang xác thực...' : 'Đăng nhập'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '13px', color: 'var(--text3)' }}>
          Chưa có tài khoản? <Link href="/signup" style={{ color: 'var(--secondary)', fontWeight: 600 }}>Đăng ký ngay</Link>
        </div>

        <div style={{ textAlign: 'center', marginTop: '16px' }}>
          <Link href="/" style={{ fontSize: '13px', color: 'var(--text2)', textDecoration: 'underline' }}>Quay lại trang thư viện</Link>
        </div>
      </div>
    </div>
  );
}

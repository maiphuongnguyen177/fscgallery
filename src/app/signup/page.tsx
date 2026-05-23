'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useToast } from '@/context/ToastContext';

export default function SignupPage() {
  const router = useRouter();
  const { showToast } = useToast();
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      showToast('Đăng ký tài khoản thành công! Hãy đăng nhập.', 'success');
      router.push('/login');
    }, 1200);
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
        {/* Brand Header */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <img src="/images/logo.png" alt="Logo" style={{ height: '48px', width: 'auto', marginBottom: '16px' }} />
          <h2 style={{ fontSize: '22px', fontWeight: 800, color: 'var(--secondary)' }}>
            Đăng Ký Tài Khoản
          </h2>
          <p style={{ fontSize: '13.5px', color: 'var(--text2)', marginTop: '6px' }}>
            Tạo tài khoản thành viên hệ thống FSC Gallery
          </p>
        </div>

        {/* Signup form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label" htmlFor="name">Họ và tên</label>
            <input 
              type="text" 
              id="name" 
              className="form-input" 
              placeholder="Nguyễn Văn A" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              required 
            />
          </div>

          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label" htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email" 
              className="form-input" 
              placeholder="example@fpt.edu.vn" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>

          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label" htmlFor="password">Mật khẩu</label>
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
            {loading ? 'Đang tạo tài khoản...' : 'Đăng ký'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '13px', color: 'var(--text3)' }}>
          Đã có tài khoản? <Link href="/login" style={{ color: 'var(--secondary)', fontWeight: 600 }}>Đăng nhập</Link>
        </div>
      </div>
    </div>
  );
}

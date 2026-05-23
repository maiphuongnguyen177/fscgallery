'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Card from '@/components/Card';
import DetailModal from '@/components/DetailModal';
import { Template, getTemplates, getFavorites } from '@/utils/db';

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<Template[]>([]);
  const [activeModalTemplate, setActiveModalTemplate] = useState<Template | null>(null);

  useEffect(() => {
    async function loadFavorites() {
      const all = await getTemplates('published');
      const favIds = getFavorites();
      const filtered = all.filter(t => favIds.includes(t.id));
      setFavorites(filtered);
    }
    loadFavorites();
  }, []);

  const handleRemoveFavorite = (id: number) => {
    setFavorites(prev => prev.filter(t => t.id !== id));
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>
      {/* Header section */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '30px' }}>
        <Link href="/" className="btn btn-secondary">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6"/></svg>
          Quay lại Thư viện
        </Link>
        <h1 style={{ fontSize: '28px', fontWeight: 800, color: 'var(--secondary)' }}>Mục Yêu Thích</h1>
      </div>

      <p style={{ color: 'var(--text2)', marginBottom: '30px' }}>
        Danh sách các mẫu prompt bạn đã bookmark lưu lại để sử dụng nhanh.
      </p>

      {favorites.length === 0 ? (
        <div style={{ background: '#fff', padding: '80px 40px', textAlign: 'center', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
          <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: 'var(--text3)', marginBottom: '16px' }}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
          <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text)' }}>Chưa có mẫu lưu nào</h3>
          <p style={{ fontSize: '14px', color: 'var(--text2)', marginTop: '8px' }}>
            Hãy bấm vào biểu tượng bookmark trên các thẻ mẫu ảnh ngoài thư viện để lưu lại tại đây.
          </p>
        </div>
      ) : (
        <div className="gallery-grid">
          {favorites.map(t => (
            <Card 
              key={t.id} 
              template={t} 
              onOpenModal={setActiveModalTemplate} 
            />
          ))}
        </div>
      )}

      {activeModalTemplate && (
        <DetailModal 
          template={activeModalTemplate} 
          onClose={() => setActiveModalTemplate(null)} 
        />
      )}
    </div>
  );
}

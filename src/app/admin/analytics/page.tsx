'use client';

import React, { useEffect, useState } from 'react';
import { Template, getTemplates } from '@/utils/db';

export default function AdminAnalyticsPage() {
  const [topViewed, setTopViewed] = useState<Template[]>([]);
  const [topCopied, setTopCopied] = useState<Template[]>([]);
  const [totalMetrics, setTotalMetrics] = useState({ views: 0, copies: 0, favorites: 0 });

  useEffect(() => {
    async function loadStats() {
      const list = await getTemplates('published');
      
      // Calculate sums
      const views = list.reduce((sum, t) => sum + (t.view_count || 0), 0);
      const copies = list.reduce((sum, t) => sum + (t.copy_count || 0), 0);
      const favs = list.reduce((sum, t) => sum + (t.favorite_count || 0), 0);
      setTotalMetrics({ views, copies, favorites: favs });

      // Sort
      const sortedViewed = [...list].sort((a, b) => (b.view_count || 0) - (a.view_count || 0)).slice(0, 5);
      const sortedCopied = [...list].sort((a, b) => (b.copy_count || 0) - (a.copy_count || 0)).slice(0, 5);
      
      setTopViewed(sortedViewed);
      setTopCopied(sortedCopied);
    }
    loadStats();
  }, []);

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      
      {/* Title */}
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 800, color: 'var(--secondary)' }}>Báo Cáo Thống Kê</h1>
        <p style={{ fontSize: '14px', color: 'var(--text2)', marginTop: '4px' }}>Chi tiết hiệu năng sử dụng của thư viện mẫu thiết kế.</p>
      </div>

      {/* Metrics Row */}
      <div className="stats-grid">
        <div className="stat-card" style={{ borderLeft: '4px solid var(--secondary)' }}>
          <div className="stat-val">{totalMetrics.views}</div>
          <div className="stat-label">Tổng lượt xem mẫu ảnh</div>
        </div>
        <div className="stat-card" style={{ borderLeft: '4px solid var(--primary)' }}>
          <div className="stat-val">{totalMetrics.copies}</div>
          <div className="stat-label">Tổng số lượt sao chép prompt</div>
        </div>
        <div className="stat-card" style={{ borderLeft: '4px solid #10b981' }}>
          <div className="stat-val">{totalMetrics.favorites}</div>
          <div className="stat-label">Tổng số lượt lưu yêu thích</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginTop: '30px' }}>
        
        {/* Top viewed bar chart widget */}
        <div style={{ background: '#fff', padding: '24px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '20px', color: 'var(--text)' }}>Mẫu ảnh được xem nhiều nhất</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {topViewed.map((item, idx) => {
              const maxView = topViewed[0]?.view_count || 1;
              const percent = Math.max(10, Math.round(((item.view_count || 0) / maxView) * 100));
              return (
                <div key={idx}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>
                    <span style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap', maxWidth: '300px' }}>{item.title}</span>
                    <span>{item.view_count} lượt xem</span>
                  </div>
                  <div style={{ height: '8px', background: '#f1f5f9', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: `${percent}%`, height: '100%', background: 'var(--secondary)', borderRadius: '4px', transition: 'width 0.5s ease-out' }}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top copied bar chart widget */}
        <div style={{ background: '#fff', padding: '24px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '20px', color: 'var(--text)' }}>Prompt được copy nhiều nhất</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {topCopied.map((item, idx) => {
              const maxCopy = topCopied[0]?.copy_count || 1;
              const percent = Math.max(10, Math.round(((item.copy_count || 0) / maxCopy) * 100));
              return (
                <div key={idx}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>
                    <span style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap', maxWidth: '300px' }}>{item.title}</span>
                    <span>{item.copy_count} lượt copy</span>
                  </div>
                  <div style={{ height: '8px', background: '#f1f5f9', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: `${percent}%`, height: '100%', background: 'var(--primary)', borderRadius: '4px', transition: 'width 0.5s ease-out' }}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}

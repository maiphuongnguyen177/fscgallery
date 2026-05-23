'use client';

import React, { useEffect, useState } from 'react';
import { Template, getTemplates } from '@/utils/db';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    total: 0,
    published: 0,
    review: 0,
    views: 0,
    copies: 0,
    favorites: 0
  });
  const [recent, setRecent] = useState<Template[]>([]);

  useEffect(() => {
    async function loadStats() {
      const list = await getTemplates();
      const published = list.filter(t => t.status === 'published');
      const review = list.filter(t => t.status === 'pending_review' || t.status === 'draft');
      
      const totalViews = list.reduce((sum, t) => sum + (t.view_count || 0), 0);
      const totalCopies = list.reduce((sum, t) => sum + (t.copy_count || 0), 0);
      const totalFavs = list.reduce((sum, t) => sum + (t.favorite_count || 0), 0);

      setStats({
        total: list.length,
        published: published.length,
        review: review.length,
        views: totalViews,
        copies: totalCopies,
        favorites: totalFavs
      });
      setRecent(list.slice(0, 5));
    }
    loadStats();
  }, []);

  return (
    <div>
      {/* Title */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: 800, color: 'var(--secondary)' }}>Tổng Quan Hệ Thống</h1>
          <p style={{ fontSize: '14px', color: 'var(--text2)', marginTop: '4px' }}>Báo cáo hoạt động thư viện mẫu ảnh & prompt</p>
        </div>
        
        <a href="/admin/templates/new" className="btn btn-primary">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: '6px' }}><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Tạo mẫu mới bằng AI
        </a>
      </div>

      {/* Stats Counter Widgets */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-val">{stats.total}</div>
          <div className="stat-label">Tổng số Mẫu</div>
        </div>
        <div className="stat-card">
          <div className="stat-val" style={{ color: '#10b981' }}>{stats.published}</div>
          <div className="stat-label">Đã Public</div>
        </div>
        <div className="stat-card">
          <div className="stat-val" style={{ color: 'var(--primary)' }}>{stats.review}</div>
          <div className="stat-label">Đợi duyệt & Nháp</div>
        </div>
        <div className="stat-card">
          <div className="stat-val" style={{ color: '#6366f1' }}>{stats.views}</div>
          <div className="stat-label">Lượt Xem</div>
        </div>
        <div className="stat-card">
          <div className="stat-val" style={{ color: '#ec4899' }}>{stats.copies}</div>
          <div className="stat-label">Lượt Copy</div>
        </div>
      </div>

      {/* Quick Access panel / layout grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '30px', marginTop: '30px' }}>
        
        {/* Recent updates */}
        <div style={{ background: '#fff', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', padding: '24px', boxShadow: 'var(--shadow-sm)' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '20px', color: 'var(--text)' }}>Cập nhật gần đây</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {recent.map((item, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyItems: 'center', gap: '16px', paddingBottom: '16px', borderBottom: idx < recent.length - 1 ? '1px solid var(--border)' : 'none' }}>
                <img src={item.image_url || '/images/logo.png'} alt="" style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', background: '#f1f5f9' }} />
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontSize: '14px', fontWeight: 700 }}>{item.title}</h4>
                  <p style={{ fontSize: '12px', color: 'var(--text2)', marginTop: '2px' }}>{item.layout_name} • {item.ratio_name}</p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                  <span className={`status-badge ${item.status}`} style={{ fontSize: '11px', padding: '2px 8px' }}>
                    {item.status === 'published' ? 'Public' : item.status === 'pending_review' ? 'Chờ Duyệt' : 'Nháp'}
                  </span>
                  <a href={`/admin/templates/${item.id}`} style={{ fontSize: '12.5px', color: 'var(--primary)', fontWeight: 600 }}>Chi tiết</a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Short Instructions / Guidelines */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ background: 'var(--secondary)', color: '#fff', borderRadius: 'var(--radius-lg)', padding: '24px', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 800, marginBottom: '12px' }}>Tài liệu hướng dẫn AI</h3>
            <p style={{ fontSize: '13.5px', opacity: 0.9, lineHeight: 1.6 }}>
              Hệ thống tích hợp quy chuẩn prompt builder của FPT Schools. Các thẻ màu thương hiệu, typography sạch sẽ, và bố cục theo khung chuẩn sẽ được tự động đính kèm vào prompt gửi đến DALL-E 3 để tạo ảnh chất lượng tốt nhất.
            </p>
            <a href="/admin/templates/new" className="btn btn-primary" style={{ background: '#fff', color: 'var(--secondary)', marginTop: '20px', width: '100%' }}>
              Trải nghiệm ngay
            </a>
          </div>

          <div style={{ background: '#fff', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', padding: '24px', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '12px', color: 'var(--text)' }}>Hoạt động hệ thống</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px', color: 'var(--text2)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Trạng thái cơ sở dữ liệu:</span>
                <span style={{ fontWeight: 600, color: '#10b981' }}>Đang hoạt động</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Chế độ DB hiện tại:</span>
                <span style={{ fontWeight: 600, color: 'var(--primary)' }}>Local / Demo Mode</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Model AI Generation:</span>
                <span style={{ fontWeight: 600, color: 'var(--secondary)' }}>gpt-4o / dall-e-3</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { Template, getTemplateById, toggleFavorite, incrementMetric } from '@/utils/db';
import { useToast } from '@/context/ToastContext';

export default function TemplateDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { showToast } = useToast();
  const [template, setTemplate] = useState<Template | null>(null);
  const [loading, setLoading] = useState(true);
  const [isFavorited, setIsFavorited] = useState(false);

  useEffect(() => {
    async function loadTemplate() {
      if (params.id) {
        const idNum = parseInt(params.id as string);
        const t = await getTemplateById(idNum);
        if (t) {
          setTemplate(t);
          incrementMetric(t.id, 'view_count');
          const favs = JSON.parse(localStorage.getItem('fsc_favorites') || '[]');
          setIsFavorited(favs.includes(t.id));
        }
      }
      setLoading(false);
    }
    loadTemplate();
  }, [params.id]);

  if (loading) {
    return (
      <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)' }}>
        <div style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text2)' }}>Đang tải thông tin mẫu...</div>
      </div>
    );
  }

  if (!template) {
    return (
      <div style={{ display: 'flex', height: '100vh', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)', gap: '16px' }}>
        <h2 style={{ color: 'var(--text)' }}>Không tìm thấy mẫu prompt</h2>
        <Link href="/" className="btn btn-primary">Quay lại Thư viện</Link>
      </div>
    );
  }

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(template.prompt);
    incrementMetric(template.id, 'copy_count');
    showToast('Đã copy prompt thiết kế!', 'success');
  };

  const handleFavoriteToggle = () => {
    const result = toggleFavorite(template.id);
    setIsFavorited(result);
    if (result) {
      showToast('Đã lưu mẫu vào bộ sưu tập!', 'success');
    } else {
      showToast('Đã xoá khỏi bộ sưu tập!', 'info');
    }
  };

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', padding: '40px 20px' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        
        {/* Back navigation */}
        <div style={{ marginBottom: '24px' }}>
          <Link href="/" className="btn btn-secondary">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: '6px' }}><polyline points="15 18 9 12 15 6"/></svg>
            Quay lại Thư viện
          </Link>
        </div>

        {/* Custom standalone page body layout (styled exactly like modal) */}
        <div style={{ background: '#fff', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
          <div className="modal-body" style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr' }}>
            
            {/* Left image column */}
            <div className="modal-img-col" style={{ padding: '40px', background: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img 
                src={template.image_url || '/images/logo.png'} 
                alt={template.title} 
                style={{ maxWidth: '100%', maxHeight: '65vh', objectFit: 'contain', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)' }}
              />
            </div>

            {/* Right specs column */}
            <div className="modal-info-col" style={{ padding: '40px' }}>
              <h1 className="modal-title" style={{ fontSize: '28px', fontWeight: 800 }}>{template.title}</h1>
              <p className="modal-desc" style={{ fontSize: '15px', color: 'var(--text2)', marginBottom: '24px' }}>{template.description}</p>

              <h4 className="modal-section-title">Prompt Thiết Kế</h4>
              <div className="prompt-box" style={{ maxHeight: 'none', overflowY: 'visible', fontSize: '13.5px' }}>
                {template.prompt}
              </div>

              <div style={{ display: 'flex', gap: '12px', marginBottom: '30px' }}>
                <button onClick={handleCopyPrompt} className="btn btn-primary" style={{ flex: 1 }}>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: '6px' }}><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>
                  Copy Prompt
                </button>
                <button 
                  onClick={handleFavoriteToggle} 
                  className={`btn ${isFavorited ? 'btn-primary' : 'btn-secondary'}`}
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill={isFavorited ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.5">
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                  </svg>
                </button>
              </div>

              <h4 className="modal-section-title">Thông Tin Chi Tiết</h4>
              <div className="metadata-grid">
                <div>
                  <div className="meta-item-label">Bố cục (Layout)</div>
                  <div className="meta-item-val">{template.layout_name || 'Mặc định'}</div>
                </div>
                <div>
                  <div className="meta-item-label">Tỷ lệ ảnh (Ratio)</div>
                  <div className="meta-item-val">{template.ratio_name || '1:1'}</div>
                </div>
                <div>
                  <div className="meta-item-label">Phong cách (Style)</div>
                  <div className="meta-item-val">{template.style_name || 'Mặc định'}</div>
                </div>
                <div>
                  <div className="meta-item-label">Lượt xem / sao chép</div>
                  <div className="meta-item-val">{template.view_count || 0} / {template.copy_count || 0}</div>
                </div>
              </div>

              <h4 className="modal-section-title">Tags</h4>
              <div className="card-tags" style={{ marginBottom: 0 }}>
                {template.tags && template.tags.map((t, idx) => (
                  <span key={idx} className="tag-chip">{t}</span>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

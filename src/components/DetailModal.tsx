'use client';

import React, { useState, useEffect } from 'react';
import { Template, toggleFavorite, incrementMetric } from '../utils/db';
import { useToast } from '../context/ToastContext';

interface DetailModalProps {
  template: Template | null;
  onClose: () => void;
}

export default function DetailModal({ template, onClose }: DetailModalProps) {
  const { showToast } = useToast();
  const [isFavorited, setIsFavorited] = useState(false);

  useEffect(() => {
    if (template) {
      incrementMetric(template.id, 'view_count');
      const favs = JSON.parse(localStorage.getItem('fsc_favorites') || '[]');
      setIsFavorited(favs.includes(template.id));
    }
  }, [template]);

  if (!template) return null;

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
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>

        <div className="modal-body">
          {/* Left Column: Image Preview */}
          <div className="modal-img-col">
            <img 
              src={template.image_url || '/images/logo.png'} 
              alt={template.title} 
              className="modal-preview-img" 
            />
          </div>

          {/* Right Column: Metadata details */}
          <div className="modal-info-col">
            <h2 className="modal-title">{template.title}</h2>
            <p className="modal-desc">{template.description}</p>

            <h4 className="modal-section-title">Prompt Thiết Kế</h4>
            <div className="prompt-box">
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
                style={{ padding: '10px 14px' }}
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill={isFavorited ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.5">
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                </svg>
              </button>
            </div>

            <h4 className="modal-section-title">Thông Tin Thiết Kế</h4>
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
                <div className="meta-item-label">Trạng thái</div>
                <div className="meta-item-val" style={{ textTransform: 'capitalize' }}>{template.status}</div>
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
  );
}

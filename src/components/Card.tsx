'use client';

import React, { useState, useEffect } from 'react';
import { Template, toggleFavorite, incrementMetric } from '../utils/db';
import { useToast } from '../context/ToastContext';

interface CardProps {
  template: Template;
  isAdmin?: boolean;
  onDelete?: (id: number) => void;
  onOpenModal: (template: Template) => void;
}

export default function Card({ template, isAdmin = false, onDelete, onOpenModal }: CardProps) {
  const { showToast } = useToast();
  const [isFavorited, setIsFavorited] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const favs = JSON.parse(localStorage.getItem('fsc_favorites') || '[]');
      setIsFavorited(favs.includes(template.id));
    }
  }, [template.id]);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(template.prompt);
    incrementMetric(template.id, 'copy_count');
    showToast('Đã copy prompt vào bộ nhớ tạm!', 'success');
  };

  const handleFavoriteToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    const result = toggleFavorite(template.id);
    setIsFavorited(result);
    if (result) {
      showToast('Đã lưu mẫu vào bộ sưu tập!', 'success');
    } else {
      showToast('Đã bỏ lưu mẫu thiết kế!', 'info');
    }
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onDelete) onDelete(template.id);
  };

  // Map ratio name to CSS class
  let ratioClass = '';
  if (template.ratio_name === '16:9') ratioClass = 'aspect-16-9';
  else if (template.ratio_name === '4:5') ratioClass = 'aspect-4-5';
  else if (template.ratio_name === '9:16') ratioClass = 'aspect-9-16';

  return (
    <div className="card" onClick={() => onOpenModal(template)}>
      <div className={`card-img-wrap ${ratioClass}`}>
        <img 
          src={template.image_url || '/images/logo.png'} 
          alt={template.title} 
          className="card-img" 
          loading="lazy" 
        />
        
        {/* Favorite Icon */}
        <button 
          className={`card-fav-badge ${isFavorited ? 'active' : ''}`}
          onClick={handleFavoriteToggle}
          title="Lưu yêu thích"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill={isFavorited ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.5">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </button>

        {/* Delete Icon (Only for Admin) */}
        {isAdmin && onDelete && (
          <button 
            className="card-delete-badge"
            onClick={handleDelete}
            title="Xoá Prompt"
          >
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/>
            </svg>
          </button>
        )}

        <div className="card-overlay">
          <button className="btn btn-primary" onClick={(e) => { e.stopPropagation(); onOpenModal(template); }}>
            Xem chi tiết
          </button>
        </div>
      </div>

      <div className="card-body">
        <div className="card-tags">
          {template.tags && template.tags.map((t, idx) => (
            <span key={idx} className="tag-chip">{t}</span>
          ))}
        </div>
        <h3 className="card-title">{template.title}</h3>
        <p className="card-desc">{template.description}</p>
        
        <div className="card-meta-row">
          <span className="badge-outline">{template.layout_name || 'Bố cục'}</span>
          <span className="badge-outline">{template.ratio_name || '1:1'}</span>
        </div>

        <button 
          onClick={handleCopy} 
          className="btn btn-secondary" 
          style={{ width: '100%', marginTop: '16px' }}
        >
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: '6px' }}><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>
          Copy Prompt
        </button>
      </div>
    </div>
  );
}

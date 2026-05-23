'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Template, getTemplates, saveTemplate, deleteTemplate } from '@/utils/db';
import { useToast } from '@/context/ToastContext';

export default function AdminTemplatesPage() {
  const { showToast } = useToast();
  const [templates, setTemplates] = useState<Template[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const loadData = async () => {
    const list = await getTemplates();
    setTemplates(list);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handlePublish = async (t: Template) => {
    try {
      await saveTemplate({ ...t, status: 'published', published_at: new Date().toISOString() });
      showToast('Đã xuất bản mẫu ảnh lên thư viện user!', 'success');
      loadData();
    } catch (e) {
      showToast('Không thể cập nhật trạng thái.', 'error');
    }
  };

  const handleClone = async (t: Template) => {
    try {
      const cloned: Partial<Template> = {
        title: `${t.title} (Bản sao)`,
        description: t.description,
        prompt: t.prompt,
        image_url: t.image_url,
        layout_id: t.layout_id,
        style_id: t.style_id,
        ratio_id: t.ratio_id,
        status: 'draft',
        tags: t.tags
      };
      await saveTemplate(cloned);
      showToast('Đã nhân bản mẫu prompt thành công!', 'success');
      loadData();
    } catch (e) {
      showToast('Lỗi khi sao chép mẫu.', 'error');
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Bạn có chắc chắn muốn xoá mẫu prompt này không? Hành động này không thể hoàn tác.')) {
      try {
        const success = await deleteTemplate(id);
        if (success) {
          showToast('Đã xoá mẫu prompt thành công!', 'success');
          loadData();
        } else {
          showToast('Lỗi khi xoá mẫu.', 'error');
        }
      } catch (e) {
        showToast('Có lỗi xảy ra.', 'error');
      }
    }
  };

  const filtered = templates.filter(t => 
    t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    t.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      {/* Top Header Row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', gap: '20px', flexWrap: 'wrap' }}>
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: 800, color: 'var(--secondary)' }}>Quản Lý Prompt & Mẫu Ảnh</h1>
          <p style={{ fontSize: '14px', color: 'var(--text2)', marginTop: '4px' }}>
            Duyệt, xuất bản, nhân bản và chỉnh sửa thư viện prompt thiết kế.
          </p>
        </div>

        <a href="/admin/templates/new" className="btn btn-primary">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: '6px' }}><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          AI Generator Mới
        </a>
      </div>

      {/* Filter and Search Bar */}
      <div style={{ background: '#fff', padding: '16px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', marginBottom: '24px', display: 'flex', gap: '16px' }}>
        <input 
          type="text" 
          placeholder="Tìm kiếm mẫu prompt theo tên..." 
          className="form-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ maxWidth: '400px' }}
        />
      </div>

      {/* Management list table */}
      {filtered.length === 0 ? (
        <div style={{ background: '#fff', padding: '60px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', textAlign: 'center' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 700 }}>Chưa có mẫu prompt nào</h3>
          <p style={{ fontSize: '14.5px', color: 'var(--text2)', marginTop: '6px' }}>Bấm vào nút "AI Generator Mới" để tạo mẫu ảnh/prompt đầu tiên của bạn.</p>
        </div>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th style={{ width: '80px' }}>Ảnh</th>
                <th>Tên Mẫu</th>
                <th>Bố cục</th>
                <th>Tỷ lệ</th>
                <th>Trạng thái</th>
                <th style={{ width: '120px' }}>Lượt xem/Copy</th>
                <th style={{ width: '220px', textAlign: 'right' }}>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(t => (
                <tr key={t.id}>
                  <td>
                    <img 
                      src={t.image_url || '/images/logo.png'} 
                      alt="" 
                      style={{ width: '56px', height: '56px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', background: '#f1f5f9' }} 
                    />
                  </td>
                  <td>
                    <div style={{ fontWeight: 700 }}>{t.title}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text2)', marginTop: '4px', maxWidth: '300px', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                      {t.description}
                    </div>
                  </td>
                  <td>{t.layout_name || '—'}</td>
                  <td><span className="badge-outline">{t.ratio_name || '1:1'}</span></td>
                  <td>
                    <span className={`status-badge ${t.status}`}>
                      {t.status === 'published' ? 'Public' : t.status === 'pending_review' ? 'Chờ duyệt' : 'Nháp'}
                    </span>
                  </td>
                  <td>
                    <div style={{ fontSize: '13px', color: 'var(--text2)' }}>👁️ {t.view_count || 0}</div>
                    <div style={{ fontSize: '13px', color: 'var(--text2)', marginTop: '2px' }}>📋 {t.copy_count || 0}</div>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                      {t.status !== 'published' && (
                        <button onClick={() => handlePublish(t)} className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '12.5px', background: '#dcfce7', color: '#166534', borderColor: '#bbf7d0' }}>
                          Duyệt
                        </button>
                      )}
                      <a href={`/admin/templates/${t.id}`} className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '12.5px' }}>
                        Sửa
                      </a>
                      <button onClick={() => handleClone(t)} className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '12.5px' }} title="Nhân bản">
                        Sao chép
                      </button>
                      <button onClick={() => handleDelete(t.id)} className="btn btn-danger" style={{ padding: '6px 12px', fontSize: '12.5px' }}>
                        Xoá
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

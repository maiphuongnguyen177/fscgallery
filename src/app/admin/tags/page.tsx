'use client';

import React, { useEffect, useState } from 'react';
import { Category, getTags, addCategory, deleteCategory } from '@/utils/db';
import { useToast } from '@/context/ToastContext';

export default function AdminTagsPage() {
  const { showToast } = useToast();
  const [tags, setTags] = useState<Category[]>([]);
  const [newName, setNewName] = useState('');

  const loadData = async () => {
    const data = await getTags();
    setTags(data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    try {
      await addCategory('tags', newName.trim());
      showToast('Đã thêm thẻ tag mới thành công!', 'success');
      setNewName('');
      loadData();
    } catch (e) {
      showToast('Lỗi khi thêm tag.', 'error');
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Bạn có chắc chắn muốn xoá thẻ tag này?')) {
      try {
        const ok = await deleteCategory('tags', id);
        if (ok) {
          showToast('Đã xoá thẻ tag thành công!', 'success');
          loadData();
        } else {
          showToast('Lỗi khi xoá.', 'error');
        }
      } catch (e) {
        showToast('Có lỗi xảy ra.', 'error');
      }
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 800, color: 'var(--secondary)' }}>Quản Lý Thẻ Tag</h1>
        <p style={{ fontSize: '14px', color: 'var(--text2)', marginTop: '4px' }}>
          Định nghĩa các từ khoá phân nhóm đề tài giúp người dùng lọc thư viện ảnh nhanh hơn.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '30px' }}>
        
        {/* Tags list table */}
        <div className="admin-table-wrap" style={{ marginTop: 0 }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Tên Thẻ tag</th>
                <th style={{ width: '100px', textAlign: 'right' }}>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {tags.map(t => (
                <tr key={t.id}>
                  <td style={{ fontWeight: 600 }}>
                    <span className="tag-chip">{t.name}</span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button onClick={() => handleDelete(t.id)} className="btn btn-danger" style={{ padding: '6px 12px', fontSize: '12px' }}>
                      Xoá
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Add tag form */}
        <div style={{ background: '#fff', padding: '24px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', height: 'fit-content' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '16px' }}>Thêm thẻ tag mới</h3>
          
          <form onSubmit={handleAdd}>
            <div className="form-group">
              <label className="form-label">Tên thẻ tag</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Ví dụ: Lễ hội Trăng rằm..." 
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }}>
              Thêm mới
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}

'use client';

import React, { useEffect, useState } from 'react';
import { Category, getRatios, addCategory, deleteCategory } from '@/utils/db';
import { useToast } from '@/context/ToastContext';

export default function AdminRatiosPage() {
  const { showToast } = useToast();
  const [ratios, setRatios] = useState<Category[]>([]);
  const [newName, setNewName] = useState('');
  const [width, setWidth] = useState('1080');
  const [height, setHeight] = useState('1080');

  const loadData = async () => {
    const data = await getRatios();
    setRatios(data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !width || !height) return;

    try {
      await addCategory('ratios', newName.trim(), {
        width: parseInt(width),
        height: parseInt(height)
      });
      showToast('Đã thêm tỷ lệ ảnh mới thành công!', 'success');
      setNewName('');
      loadData();
    } catch (e) {
      showToast('Lỗi khi thêm tỷ lệ.', 'error');
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Bạn có chắc chắn muốn xoá tỷ lệ ảnh này?')) {
      try {
        const ok = await deleteCategory('ratios', id);
        if (ok) {
          showToast('Đã xoá tỷ lệ ảnh thành công!', 'success');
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
        <h1 style={{ fontSize: '28px', fontWeight: 800, color: 'var(--secondary)' }}>Quản Lý Tỷ Lệ Ảnh</h1>
        <p style={{ fontSize: '14px', color: 'var(--text2)', marginTop: '4px' }}>
          Định nghĩa kích thước tỷ lệ (Aspect Ratio) phục vụ các định dạng bài đăng khác nhau.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '30px' }}>
        
        {/* Ratios list table */}
        <div className="admin-table-wrap" style={{ marginTop: 0 }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Tên Tỷ lệ</th>
                <th>Kích thước</th>
                <th style={{ width: '100px', textAlign: 'right' }}>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {ratios.map(r => (
                <tr key={r.id}>
                  <td style={{ fontWeight: 600 }}>{r.name}</td>
                  <td>{r.width} x {r.height} px</td>
                  <td style={{ textAlign: 'right' }}>
                    <button onClick={() => handleDelete(r.id)} className="btn btn-danger" style={{ padding: '6px 12px', fontSize: '12px' }}>
                      Xoá
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Add ratio form */}
        <div style={{ background: '#fff', padding: '24px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', height: 'fit-content' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '16px' }}>Thêm tỷ lệ mới</h3>
          
          <form onSubmit={handleAdd}>
            <div className="form-group">
              <label className="form-label">Tên tỷ lệ (ví dụ: 1:1, 16:9)</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="4:5" 
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Chiều rộng (Width px)</label>
              <input 
                type="number" 
                className="form-input" 
                placeholder="1080" 
                value={width}
                onChange={(e) => setWidth(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Chiều cao (Height px)</label>
              <input 
                type="number" 
                className="form-input" 
                placeholder="1350" 
                value={height}
                onChange={(e) => setHeight(e.target.value)}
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

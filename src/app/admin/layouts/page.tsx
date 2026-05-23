'use client';

import React, { useEffect, useState } from 'react';
import { Category, getLayouts, addCategory, deleteCategory } from '@/utils/db';
import { useToast } from '@/context/ToastContext';

export default function AdminLayoutsPage() {
  const { showToast } = useToast();
  const [layouts, setLayouts] = useState<Category[]>([]);
  const [newName, setNewName] = useState('');

  const loadData = async () => {
    const data = await getLayouts();
    setLayouts(data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    try {
      await addCategory('layouts', newName.trim());
      showToast('Đã thêm bố cục thiết kế mới!', 'success');
      setNewName('');
      loadData();
    } catch (e) {
      showToast('Lỗi khi thêm danh mục.', 'error');
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Xoá bố cục này có thể ảnh hưởng đến các mẫu prompt liên quan. Bạn có chắc chắn muốn xoá?')) {
      try {
        const ok = await deleteCategory('layouts', id);
        if (ok) {
          showToast('Đã xoá bố cục thành công!', 'success');
          loadData();
        } else {
          showToast('Không thể xoá bố cục.', 'error');
        }
      } catch (e) {
        showToast('Có lỗi xảy ra.', 'error');
      }
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 800, color: 'var(--secondary)' }}>Quản Lý Bố Cục Thiết Kế</h1>
        <p style={{ fontSize: '14px', color: 'var(--text2)', marginTop: '4px' }}>
          Định nghĩa cấu trúc hình ảnh mẫu được sử dụng trong thư viện FPT Schools.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '30px' }}>
        
        {/* Layouts list table */}
        <div className="admin-table-wrap" style={{ marginTop: 0 }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Tên Bố cục</th>
                <th style={{ width: '100px', textAlign: 'right' }}>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {layouts.map(l => (
                <tr key={l.id}>
                  <td style={{ fontWeight: 600 }}>{l.name}</td>
                  <td style={{ textAlign: 'right' }}>
                    <button onClick={() => handleDelete(l.id)} className="btn btn-danger" style={{ padding: '6px 12px', fontSize: '12px' }}>
                      Xoá
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Add layout form */}
        <div style={{ background: '#fff', padding: '24px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', height: 'fit-content' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '16px' }}>Thêm bố cục mới</h3>
          
          <form onSubmit={handleAdd}>
            <div className="form-group">
              <label className="form-label">Tên bố cục</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Ví dụ: Bố cục 3 ảnh đứng..." 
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

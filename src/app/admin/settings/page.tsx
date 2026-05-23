'use client';

import React from 'react';
import { useToast } from '@/context/ToastContext';

export default function AdminSettingsPage() {
  const { showToast } = useToast();

  const handleResetGallery = () => {
    if (confirm('Hành động này sẽ tải lại 6 mẫu prompt mặc định ban đầu và xoá các mẫu tự tạo. Bạn có chắc chắn?')) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('fsc_prompts');
        localStorage.removeItem('fsc_layouts');
        localStorage.removeItem('fsc_styles');
        localStorage.removeItem('fsc_ratios');
        localStorage.removeItem('fsc_tags');
        localStorage.removeItem('fsc_favorites');
        
        showToast('Đã khôi phục cài đặt gốc thư viện mẫu!', 'success');
        setTimeout(() => {
          window.location.reload();
        }, 1000);
      }
    }
  };

  const handleClearAll = () => {
    if (confirm('CẢNH BÁO: Hành động này sẽ xoá hoàn toàn tất cả các mẫu prompt và danh mục. Bạn chắc chắn chứ?')) {
      if (typeof window !== 'undefined') {
        localStorage.setItem('fsc_prompts', JSON.stringify([]));
        showToast('Đã xoá sạch toàn bộ mẫu prompt trong thư viện!', 'success');
        setTimeout(() => {
          window.location.reload();
        }, 1000);
      }
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 800, color: 'var(--secondary)' }}>Cài Đặt Hệ Thống</h1>
        <p style={{ fontSize: '14px', color: 'var(--text2)', marginTop: '4px' }}>Cấu hình tham số thư viện ảnh và cơ sở dữ liệu.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
        
        {/* Connection status card */}
        <div style={{ background: '#fff', padding: '30px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '20px', color: 'var(--text)' }}>Kết nối Cơ sở dữ liệu</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '12px', borderBottom: '1px solid var(--border)' }}>
              <span style={{ color: 'var(--text2)', fontSize: '14px' }}>Chế độ hoạt động hiện tại</span>
              <span style={{ fontWeight: 700, color: 'var(--primary)', fontSize: '14px' }}>Local / Demo Mode (LocalStorage)</span>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '12px', borderBottom: '1px solid var(--border)' }}>
              <span style={{ color: 'var(--text2)', fontSize: '14px' }}>Trạng thái Supabase Cloud</span>
              <span style={{ fontWeight: 700, color: 'var(--text3)', fontSize: '14px' }}>Chưa kết nối (Thiếu env vars)</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text2)', fontSize: '14px' }}>Model AI Metadata & Images</span>
              <span style={{ fontWeight: 700, color: 'var(--secondary)', fontSize: '14px' }}>gpt-4o & dall-e-3 (OpenAI)</span>
            </div>
          </div>

          <div style={{ marginTop: '24px', padding: '16px', background: '#f8fafc', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', fontSize: '13px', color: 'var(--text2)', lineHeight: '1.6' }}>
            <strong>💡 Hướng dẫn cấu hình Production:</strong> Để lưu trữ vĩnh viễn trên Cloud và tạo ảnh bằng tài khoản OpenAI của riêng bạn, hãy tạo file <code>.env.local</code> ở thư mục gốc dự án và định nghĩa các biến:
            <pre style={{ marginTop: '8px', background: '#1e293b', color: '#f8fafc', padding: '12px', borderRadius: '6px', overflowX: 'auto', fontSize: '12px' }}>
{`NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
OPENAI_API_KEY=your_openai_api_key`}
            </pre>
          </div>
        </div>

        {/* Danger zone panel */}
        <div style={{ background: '#fff', padding: '30px', borderRadius: 'var(--radius-lg)', border: '1px solid #fee2e2', boxShadow: 'var(--shadow-sm)' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#dc2626', marginBottom: '8px' }}>Danger Zone</h3>
          <p style={{ fontSize: '13.5px', color: 'var(--text2)', marginBottom: '24px' }}>Các hành động dọn dẹp và khôi phục cơ sở dữ liệu mẫu.</p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', paddingBottom: '16px', borderBottom: '1px solid #fee2e2' }}>
              <div>
                <h4 style={{ fontSize: '14.5px', fontWeight: 700 }}>Khôi phục thư viện mẫu ảnh</h4>
                <p style={{ fontSize: '13px', color: 'var(--text2)', marginTop: '2px' }}>Dọn dẹp các dữ liệu tuỳ biến hiện tại và tải lại 6 mẫu ảnh chuẩn ban đầu.</p>
              </div>
              <button onClick={handleResetGallery} className="btn btn-danger" style={{ background: '#dc2626' }}>
                Reset Thư viện
              </button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
              <div>
                <h4 style={{ fontSize: '14.5px', fontWeight: 700 }}>Xoá toàn bộ mẫu prompt</h4>
                <p style={{ fontSize: '13px', color: 'var(--text2)', marginTop: '2px' }}>Xoá sạch sẽ toàn bộ dữ liệu thiết kế trong bảng prompts.</p>
              </div>
              <button onClick={handleClearAll} className="btn btn-danger" style={{ background: '#ef4444' }}>
                Xoá sạch prompts
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

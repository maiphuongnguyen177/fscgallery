'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { 
  Template, 
  Category, 
  getTemplateById, 
  getLayouts, 
  getStyles, 
  getRatios, 
  saveTemplate, 
  deleteTemplate 
} from '@/utils/db';
import { useToast } from '@/context/ToastContext';

export default function AdminEditTemplatePage() {
  const router = useRouter();
  const params = useParams();
  const { showToast } = useToast();

  const [layouts, setLayouts] = useState<Category[]>([]);
  const [styles, setStyles] = useState<Category[]>([]);
  const [ratios, setRatios] = useState<Category[]>([]);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [prompt, setPrompt] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [layoutId, setLayoutId] = useState('');
  const [styleId, setStyleId] = useState('');
  const [ratioId, setRatioId] = useState('');
  const [status, setStatus] = useState('draft');
  const [tagsString, setTagsString] = useState('');
  
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const L = await getLayouts();
      const S = await getStyles();
      const R = await getRatios();
      setLayouts(L);
      setStyles(S);
      setRatios(R);

      if (params.id) {
        const idNum = parseInt(params.id as string);
        const t = await getTemplateById(idNum);
        if (t) {
          setTitle(t.title);
          setDescription(t.description);
          setPrompt(t.prompt);
          setImageUrl(t.image_url);
          setLayoutId(t.layout_id?.toString() || '');
          setStyleId(t.style_id?.toString() || '');
          setRatioId(t.ratio_id?.toString() || '');
          setStatus(t.status);
          setTagsString(t.tags?.join(', ') || '');
        } else {
          showToast('Không tìm thấy mẫu prompt này!', 'error');
          router.push('/admin/templates');
        }
      }
      setLoading(false);
    }
    loadData();
  }, [params.id, router]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!params.id) return;

    try {
      const idNum = parseInt(params.id as string);
      await saveTemplate({
        id: idNum,
        title,
        description,
        prompt,
        image_url: imageUrl,
        layout_id: layoutId ? parseInt(layoutId) : null,
        style_id: styleId ? parseInt(styleId) : null,
        ratio_id: ratioId ? parseInt(ratioId) : null,
        status,
        tags: tagsString.split(',').map(s => s.trim()).filter(Boolean),
        published_at: status === 'published' ? new Date().toISOString() : undefined
      });

      showToast('Cập nhật mẫu prompt thành công!', 'success');
      router.push('/admin/templates');
    } catch (err) {
      showToast('Lỗi khi lưu mẫu.', 'error');
    }
  };

  const handleDelete = async () => {
    if (!params.id) return;
    if (confirm('Bạn có chắc chắn muốn xoá mẫu prompt này không?')) {
      try {
        const idNum = parseInt(params.id as string);
        const success = await deleteTemplate(idNum);
        if (success) {
          showToast('Đã xoá mẫu prompt thành công!', 'success');
          router.push('/admin/templates');
        } else {
          showToast('Lỗi khi xoá.', 'error');
        }
      } catch (err) {
        showToast('Có lỗi xảy ra.', 'error');
      }
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)' }}>
        <div style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text2)' }}>Đang tải dữ liệu chỉnh sửa...</div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      
      {/* Title */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: 800, color: 'var(--secondary)' }}>Chỉnh Sửa Mẫu Thiết Kế</h1>
          <p style={{ fontSize: '14px', color: 'var(--text2)', marginTop: '4px' }}>Mã số mẫu: #{params.id}</p>
        </div>
        
        <button onClick={handleDelete} className="btn btn-danger">
          Xoá mẫu
        </button>
      </div>

      {/* Editor Form */}
      <div style={{ background: '#fff', padding: '30px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
        
        <form onSubmit={handleSave}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '30px' }}>
            
            {/* Left Inputs */}
            <div>
              <div className="form-group">
                <label className="form-label">Tiêu đề thiết kế</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={title} 
                  onChange={(e) => setTitle(e.target.value)} 
                  required 
                />
              </div>

              <div className="form-group">
                <label className="form-label">Mô tả mục đích mẫu</label>
                <textarea 
                  className="form-textarea" 
                  rows={3} 
                  value={description} 
                  onChange={(e) => setDescription(e.target.value)} 
                  required 
                />
              </div>

              <div className="form-group">
                <label className="form-label">Prompt gửi mô hình AI</label>
                <textarea 
                  className="form-textarea" 
                  rows={6} 
                  value={prompt} 
                  onChange={(e) => setPrompt(e.target.value)} 
                  style={{ fontFamily: 'monospace', fontSize: '12.5px' }}
                  required 
                />
              </div>

              <div className="form-group">
                <label className="form-label">Thẻ tags (Cách nhau bằng dấu phẩy)</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={tagsString} 
                  onChange={(e) => setTagsString(e.target.value)} 
                  placeholder="Tuyển sinh, Học bổng, Lịch học"
                />
              </div>
            </div>

            {/* Right Meta columns */}
            <div>
              <div className="form-group">
                <label className="form-label font-bold">Hình ảnh thiết kế (URL)</label>
                <div style={{ aspectRatio: '1/1', background: '#f8fafc', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', overflow: 'hidden', marginBottom: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <img src={imageUrl || '/images/logo.png'} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div>
                <input 
                  type="text" 
                  className="form-input" 
                  value={imageUrl} 
                  onChange={(e) => setImageUrl(e.target.value)} 
                  placeholder="Đường dẫn ảnh mẫu..."
                />
              </div>

              <div className="form-group">
                <label className="form-label">Bố cục (Layout)</label>
                <select className="form-select" value={layoutId} onChange={(e) => setLayoutId(e.target.value)}>
                  <option value="">Không phân loại</option>
                  {layouts.map(l => (
                    <option key={l.id} value={l.id}>{l.name}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Phong cách (Style)</label>
                <select className="form-select" value={styleId} onChange={(e) => setStyleId(e.target.value)}>
                  <option value="">Không phân loại</option>
                  {styles.map(s => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Tỷ lệ (Ratio)</label>
                <select className="form-select" value={ratioId} onChange={(e) => setRatioId(e.target.value)}>
                  <option value="">Không phân loại</option>
                  {ratios.map(r => (
                    <option key={r.id} value={r.id}>{r.name}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Trạng thái công bố</label>
                <select className="form-select" value={status} onChange={(e) => setStatus(e.target.value)}>
                  <option value="draft">Bản nháp (Draft)</option>
                  <option value="pending_review">Chờ duyệt (Pending Review)</option>
                  <option value="published">Xuất bản (Public)</option>
                </select>
              </div>
            </div>

          </div>

          <div style={{ display: 'flex', gap: '12px', marginTop: '30px', borderTop: '1px solid var(--border)', paddingTop: '20px' }}>
            <button type="button" onClick={() => router.push('/admin/templates')} className="btn btn-secondary" style={{ flex: 1 }}>
              Huỷ bỏ
            </button>
            <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
              Cập nhật thay đổi
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}

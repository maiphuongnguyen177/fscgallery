'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Category, getLayouts, getStyles, getRatios, saveTemplate } from '@/utils/db';
import { useToast } from '@/context/ToastContext';

export default function AdminNewTemplatePage() {
  const router = useRouter();
  const { showToast } = useToast();

  // Categories list
  const [layouts, setLayouts] = useState<Category[]>([]);
  const [styles, setStyles] = useState<Category[]>([]);
  const [ratios, setRatios] = useState<Category[]>([]);

  // Generation Input fields
  const [layoutId, setLayoutId] = useState<string>('');
  const [styleId, setStyleId] = useState<string>('');
  const [ratioId, setRatioId] = useState<string>('');
  const [niche, setNiche] = useState<string>('Tuyển sinh');
  const [textOverlay, setTextOverlay] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  // Generation Status and progress
  const [generating, setGenerating] = useState(false);
  const [genStep, setGenStep] = useState<string>('');

  // Generation Output fields (Editable after completion)
  const [aiData, setAiData] = useState<{
    title: string;
    description: string;
    prompt: string;
    image_url: string;
    tags: string[];
  } | null>(null);

  // Load lists
  useEffect(() => {
    async function loadData() {
      const L = await getLayouts();
      const S = await getStyles();
      const R = await getRatios();
      setLayouts(L);
      setStyles(S);
      setRatios(R);
      
      if (L.length > 0) setLayoutId(L[0].id.toString());
      if (S.length > 0) setStyleId(S[0].id.toString());
      if (R.length > 0) setRatioId(R[0].id.toString());
    }
    loadData();
  }, []);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setGenerating(true);
    setAiData(null);

    const activeLayout = layouts.find(l => l.id.toString() === layoutId);
    const activeStyle = styles.find(s => s.id.toString() === styleId);
    const activeRatio = ratios.find(r => r.id.toString() === ratioId);

    try {
      // Step 1: Metadata generation
      setGenStep('Đang khởi tạo thông tin tiêu đề, mô tả và từ khoá (GPT-4o)...');
      const metaRes = await fetch('/api/generate-metadata', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          layout: activeLayout?.name,
          style: activeStyle?.name,
          ratio: activeRatio?.name,
          textOverlay,
          niche,
          notes
        })
      });
      const metaData = await metaRes.json();
      if (metaData.error) throw new Error(metaData.error);

      // Step 2: Structured Prompt Assembly
      setGenStep('Đang chuẩn hóa prompt theo tiêu chuẩn thiết kế của FPT Schools...');
      const promptRes = await fetch('/api/generate-prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          layout: activeLayout?.name,
          style: activeStyle?.name,
          ratio: activeRatio?.name,
          textOverlay,
          niche,
          notes
        })
      });
      const promptData = await promptRes.json();
      if (promptData.error) throw new Error(promptData.error);

      // Step 3: DALL-E 3 Image Generation
      setGenStep('Đang tạo ảnh thiết kế demo bằng AI DALL-E 3 (quá trình này mất khoảng 5-10s)...');
      const imgRes = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: promptData.prompt,
          ratio: activeRatio?.name
        })
      });
      const imgData = await imgRes.json();
      if (imgData.error) throw new Error(imgData.error);

      // Save generated results to output state
      setAiData({
        title: metaData.title || `Mẫu thiết kế ${niche}`,
        description: metaData.description || 'Mẫu thiết kế sinh động tạo bởi AI.',
        prompt: promptData.prompt,
        image_url: imgData.image_url || '/images/logo.png',
        tags: metaData.tags || [niche, activeLayout?.name || '']
      });

      showToast('Khởi tạo mẫu thiết kế thành công!', 'success');
    } catch (err: any) {
      console.error(err);
      showToast(`Lỗi khi tạo ảnh: ${err.message || 'Vui lòng kiểm tra lại cấu hình'}`, 'error');
    } finally {
      setGenerating(false);
      setGenStep('');
    }
  };

  const handleSave = async (status: 'draft' | 'published') => {
    if (!aiData) return;

    try {
      await saveTemplate({
        title: aiData.title,
        description: aiData.description,
        prompt: aiData.prompt,
        image_url: aiData.image_url,
        layout_id: parseInt(layoutId),
        style_id: parseInt(styleId),
        ratio_id: parseInt(ratioId),
        status: status,
        tags: aiData.tags,
        published_at: status === 'published' ? new Date().toISOString() : undefined
      });

      showToast(status === 'published' ? 'Đã xuất bản mẫu ảnh thành công!' : 'Đã lưu mẫu nháp!', 'success');
      router.push('/admin/templates');
    } catch (err) {
      showToast('Có lỗi xảy ra khi lưu mẫu.', 'error');
    }
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      
      {/* Page Title */}
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 800, color: 'var(--secondary)' }}>Tạo Mẫu Bằng AI Automation</h1>
        <p style={{ fontSize: '14px', color: 'var(--text2)', marginTop: '4px' }}>
          Nhập mô tả chủ đề, hệ thống AI sẽ tự động sinh tiêu đề, prompt và ảnh thiết kế chuẩn.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: aiData ? '1fr 1fr' : '1fr', gap: '30px' }}>
        
        {/* Left Column: Generation Request Form */}
        <div style={{ background: '#fff', padding: '30px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '20px' }}>Thông số thiết kế</h3>
          
          <form onSubmit={handleGenerate}>
            <div className="form-group">
              <label className="form-label">Chọn Bố cục ảnh (Layout)</label>
              <select className="form-select" value={layoutId} onChange={(e) => setLayoutId(e.target.value)}>
                {layouts.map(l => (
                  <option key={l.id} value={l.id}>{l.name}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Phong cách thiết kế (Style)</label>
              <select className="form-select" value={styleId} onChange={(e) => setStyleId(e.target.value)}>
                {styles.map(s => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Tỷ lệ khung hình (Ratio)</label>
              <select className="form-select" value={ratioId} onChange={(e) => setRatioId(e.target.value)}>
                {ratios.map(r => (
                  <option key={r.id} value={r.id}>{r.name}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Chủ đề thiết kế (Niche)</label>
              <input 
                type="text" 
                className="form-input" 
                value={niche} 
                onChange={(e) => setNiche(e.target.value)} 
                placeholder="Ví dụ: Học bổng, Lễ hội thể thao, Khai giảng..."
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Nội dung chữ cần xuất hiện trên ảnh (Text Overlay)</label>
              <input 
                type="text" 
                className="form-input" 
                value={textOverlay} 
                onChange={(e) => setTextOverlay(e.target.value)} 
                placeholder="Ví dụ: Đăng ký tuyển sinh lớp 10 ngay hôm nay!"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Ghi chú bổ sung (Tuỳ chọn)</label>
              <textarea 
                className="form-textarea" 
                rows={3} 
                value={notes} 
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Yêu cầu thêm về màu sắc, chi tiết hình ảnh..."
              />
            </div>

            <button 
              type="submit" 
              className="btn btn-primary" 
              style={{ width: '100%', padding: '12px', fontSize: '15px', fontWeight: 700, marginTop: '10px' }}
              disabled={generating}
            >
              {generating ? 'Đang khởi tạo bằng AI...' : 'Tạo Prompt & Ảnh bằng AI'}
            </button>
          </form>

          {generating && (
            <div style={{ marginTop: '20px', padding: '16px', background: '#f8fafc', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', textAlign: 'center' }}>
              <div style={{ 
                width: '24px', 
                height: '24px', 
                border: '3px solid var(--border)', 
                borderTopColor: 'var(--primary)', 
                borderRadius: '50%', 
                animation: 'spin 1s linear infinite', 
                margin: '0 auto 12px auto' 
              }}></div>
              <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
              <p style={{ fontSize: '13px', color: 'var(--text2)', fontWeight: 500 }}>{genStep}</p>
            </div>
          )}
        </div>

        {/* Right Column: AI Generation Results Preview Panel (Editable) */}
        {aiData && (
          <div style={{ background: '#fff', padding: '30px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '20px' }}>Kết quả AI và Điều chỉnh</h3>
            
            {/* Generated Image preview */}
            <div style={{ aspectRatio: '16/9', background: '#f8fafc', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', overflow: 'hidden', marginBottom: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img src={aiData.image_url} alt="AI Generated Preview" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>

            <div className="form-group">
              <label className="form-label">Tiêu đề mẫu ảnh</label>
              <input 
                type="text" 
                className="form-input" 
                value={aiData.title}
                onChange={(e) => setAiData({ ...aiData, title: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Mô tả chi tiết</label>
              <textarea 
                className="form-textarea" 
                rows={3} 
                value={aiData.description}
                onChange={(e) => setAiData({ ...aiData, description: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Prompt chuẩn hóa (Gửi AI)</label>
              <textarea 
                className="form-textarea" 
                rows={5} 
                value={aiData.prompt}
                onChange={(e) => setAiData({ ...aiData, prompt: e.target.value })}
                style={{ fontFamily: 'monospace', fontSize: '12px' }}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Tags (Cách nhau bằng dấu phẩy)</label>
              <input 
                type="text" 
                className="form-input" 
                value={aiData.tags.join(', ')}
                onChange={(e) => setAiData({ ...aiData, tags: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })}
              />
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
              <button onClick={() => handleSave('draft')} className="btn btn-secondary" style={{ flex: 1 }}>
                Lưu làm nháp
              </button>
              <button onClick={() => handleSave('published')} className="btn btn-primary" style={{ flex: 1 }}>
                Xuất bản (Public)
              </button>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}

'use client';

import React, { useEffect, useState } from 'react';
import Header from '@/components/Header';
import SidebarFilter from '@/components/SidebarFilter';
import Card from '@/components/Card';
import DetailModal from '@/components/DetailModal';
import { 
  Template, 
  Category, 
  getLayouts, 
  getStyles, 
  getRatios, 
  getTags, 
  getTemplates 
} from '@/utils/db';

export default function HomePage() {
  // DB States
  const [layouts, setLayouts] = useState<Category[]>([]);
  const [styles, setStyles] = useState<Category[]>([]);
  const [ratios, setRatios] = useState<Category[]>([]);
  const [tags, setTags] = useState<Category[]>([]);
  const [templates, setTemplates] = useState<Template[]>([]);
  
  // Interactive UI States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLayouts, setSelectedLayouts] = useState<number[]>([]);
  const [selectedStyles, setSelectedStyles] = useState<number[]>([]);
  const [selectedRatios, setSelectedRatios] = useState<number[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [sortOption, setSortOption] = useState('newest');
  
  const [activeModalTemplate, setActiveModalTemplate] = useState<Template | null>(null);

  // Hydrate lists
  useEffect(() => {
    async function loadData() {
      const L = await getLayouts();
      const S = await getStyles();
      const R = await getRatios();
      const T = await getTags();
      const P = await getTemplates('published');
      setLayouts(L);
      setStyles(S);
      setRatios(R);
      setTags(T);
      setTemplates(P);
    }
    loadData();
  }, []);

  // Filter templates list
  const filteredTemplates = templates.filter(t => {
    // Search query match
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchTitle = t.title.toLowerCase().includes(query);
      const matchDesc = t.description.toLowerCase().includes(query);
      const matchPrompt = t.prompt.toLowerCase().includes(query);
      const matchTags = t.tags?.some(tag => tag.toLowerCase().includes(query));
      if (!matchTitle && !matchDesc && !matchPrompt && !matchTags) return false;
    }

    // Sidebar filters match
    if (selectedLayouts.length > 0 && t.layout_id && !selectedLayouts.includes(t.layout_id)) return false;
    if (selectedStyles.length > 0 && t.style_id && !selectedStyles.includes(t.style_id)) return false;
    if (selectedRatios.length > 0 && t.ratio_id && !selectedRatios.includes(t.ratio_id)) return false;
    
    if (selectedTags.length > 0) {
      const match = selectedTags.some(tag => t.tags?.includes(tag));
      if (!match) return false;
    }

    return true;
  });

  // Sort templates list
  const sortedTemplates = [...filteredTemplates].sort((a, b) => {
    if (sortOption === 'newest') return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    if (sortOption === 'oldest') return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
    if (sortOption === 'az') return a.title.localeCompare(b.title);
    if (sortOption === 'views') return (b.view_count || 0) - (a.view_count || 0);
    if (sortOption === 'copies') return (b.copy_count || 0) - (a.copy_count || 0);
    return 0;
  });

  return (
    <div className="app-container">
      {/* Sidebar filter column */}
      <SidebarFilter 
        layouts={layouts}
        styles={styles}
        ratios={ratios}
        tags={tags}
        selectedLayouts={selectedLayouts}
        setSelectedLayouts={setSelectedLayouts}
        selectedStyles={selectedStyles}
        setSelectedStyles={setSelectedStyles}
        selectedRatios={selectedRatios}
        setSelectedRatios={setSelectedRatios}
        selectedTags={selectedTags}
        setSelectedTags={setSelectedTags}
      />

      {/* Main content grid column */}
      <main className="main-content">
        <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

        {/* Gallery Title & Sorting controls */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h1 style={{ fontSize: '26px', fontWeight: 800, color: 'var(--secondary)' }}>Thư viện Mẫu Ảnh & Prompt</h1>
            <p style={{ fontSize: '14px', color: 'var(--text2)', marginTop: '4px' }}>
              Khám phá {sortedTemplates.length} mẫu thiết kế được tối ưu cho FPT Schools
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text2)' }}>Sắp xếp:</span>
            <select 
              value={sortOption} 
              onChange={(e) => setSortOption(e.target.value)} 
              className="form-select"
              style={{ width: '180px', padding: '8px 12px' }}
            >
              <option value="newest">Mới nhất</option>
              <option value="oldest">Cũ nhất</option>
              <option value="az">Tên A-Z</option>
              <option value="views">Lượt xem nhiều</option>
              <option value="copies">Lượt copy nhiều</option>
            </select>
          </div>
        </div>

        {/* Gallery cards */}
        {sortedTemplates.length === 0 ? (
          <div style={{ background: '#fff', padding: '60px', textAlign: 'center', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
            <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: 'var(--text3)', marginBottom: '16px' }}><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text)' }}>Không tìm thấy kết quả</h3>
            <p style={{ fontSize: '14px', color: 'var(--text2)', marginTop: '8px' }}>Hãy thử điều chỉnh hoặc xoá bớt các bộ lọc đang chọn.</p>
          </div>
        ) : (
          <div className="gallery-grid">
            {sortedTemplates.map(t => (
              <Card 
                key={t.id} 
                template={t} 
                onOpenModal={setActiveModalTemplate} 
              />
            ))}
          </div>
        )}
      </main>

      {/* Details modal overlay */}
      {activeModalTemplate && (
        <DetailModal 
          template={activeModalTemplate} 
          onClose={() => setActiveModalTemplate(null)} 
        />
      )}
    </div>
  );
}

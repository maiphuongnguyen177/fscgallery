'use client';

import React from 'react';
import { Category } from '../utils/db';

interface SidebarFilterProps {
  layouts: Category[];
  styles: Category[];
  ratios: Category[];
  tags: Category[];
  selectedLayouts: number[];
  setSelectedLayouts: React.Dispatch<React.SetStateAction<number[]>>;
  selectedStyles: number[];
  setSelectedStyles: React.Dispatch<React.SetStateAction<number[]>>;
  selectedRatios: number[];
  setSelectedRatios: React.Dispatch<React.SetStateAction<number[]>>;
  selectedTags: string[];
  setSelectedTags: React.Dispatch<React.SetStateAction<string[]>>;
}

export default function SidebarFilter({
  layouts,
  styles,
  ratios,
  tags,
  selectedLayouts,
  setSelectedLayouts,
  selectedStyles,
  setSelectedStyles,
  selectedRatios,
  setSelectedRatios,
  selectedTags,
  setSelectedTags,
}: SidebarFilterProps) {
  
  const handleToggle = (id: any, list: any[], setList: any) => {
    const idx = list.indexOf(id);
    if (idx === -1) {
      setList([...list, id]);
    } else {
      setList(list.filter(item => item !== id));
    }
  };

  const hasActiveFilters = 
    selectedLayouts.length > 0 ||
    selectedStyles.length > 0 ||
    selectedRatios.length > 0 ||
    selectedTags.length > 0;

  const handleClearAll = () => {
    setSelectedLayouts([]);
    setSelectedStyles([]);
    setSelectedRatios([]);
    setSelectedTags([]);
  };

  return (
    <aside className="sidebar">
      <div className="logo-wrap">
        <img src="/images/logo.png" alt="FPT Schools Logo" className="logo-img" />
        <div className="logo-title">
          FSC <span className="logo-accent">Gallery</span>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <span className="nav-section-title" style={{ margin: 0 }}>Bộ lọc tìm kiếm</span>
        {hasActiveFilters && (
          <button onClick={handleClearAll} className="filter-clear">
            Xoá bộ lọc
          </button>
        )}
      </div>

      {/* 1. Layouts Filter */}
      <div className="filter-group">
        <h4 className="filter-title">Bố cục ảnh</h4>
        {layouts.map(l => (
          <label key={l.id} className="filter-option">
            <input 
              type="checkbox" 
              checked={selectedLayouts.includes(l.id)} 
              onChange={() => handleToggle(l.id, selectedLayouts, setSelectedLayouts)}
            />
            {l.name}
          </label>
        ))}
      </div>

      {/* 2. Styles Filter */}
      <div className="filter-group">
        <h4 className="filter-title">Phong cách thiết kế</h4>
        {styles.map(s => (
          <label key={s.id} className="filter-option">
            <input 
              type="checkbox" 
              checked={selectedStyles.includes(s.id)} 
              onChange={() => handleToggle(s.id, selectedStyles, setSelectedStyles)}
            />
            {s.name}
          </label>
        ))}
      </div>

      {/* 3. Ratios Filter */}
      <div className="filter-group">
        <h4 className="filter-title">Tỷ lệ ảnh</h4>
        {ratios.map(r => (
          <label key={r.id} className="filter-option">
            <input 
              type="checkbox" 
              checked={selectedRatios.includes(r.id)} 
              onChange={() => handleToggle(r.id, selectedRatios, setSelectedRatios)}
            />
            {r.name}
          </label>
        ))}
      </div>

      {/* 4. Tags Filter */}
      <div className="filter-group">
        <h4 className="filter-title">Thẻ Tag</h4>
        {tags.map(t => (
          <label key={t.id} className="filter-option">
            <input 
              type="checkbox" 
              checked={selectedTags.includes(t.name)} 
              onChange={() => handleToggle(t.name, selectedTags, setSelectedTags)}
            />
            {t.name}
          </label>
        ))}
      </div>
    </aside>
  );
}

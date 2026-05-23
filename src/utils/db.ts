import { createClient } from '@supabase/supabase-js';

// Define TS Types
export interface Template {
  id: number;
  title: string;
  description: string;
  prompt: string;
  image_url: string;
  layout_id: number | null;
  style_id: number | null;
  ratio_id: number | null;
  status: string; // 'draft' | 'pending_review' | 'published' | 'archived'
  created_at: string;
  published_at?: string;
  view_count: number;
  copy_count: number;
  favorite_count: number;
  tags?: string[];
  layout_name?: string;
  style_name?: string;
  ratio_name?: string;
}

export interface Category {
  id: number;
  name: string;
  description?: string;
  slug: string;
  width?: number; // For ratios
  height?: number; // For ratios
}

// Check if Supabase env vars are configured
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const isSupabase = !!(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabase 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Standard Fallback Datastore (Mock Seed)
const defaultLayouts: Category[] = [
  { id: 1, name: 'Bố cục ưu đãi / khuyến mãi', slug: 'uu-dai' },
  { id: 2, name: 'Bố cục poster sự kiện', slug: 'su-kien-layout' },
  { id: 3, name: 'Bố cục bảng thông tin', slug: 'bang-thong-tin' },
  { id: 4, name: 'Bố cục testimonial', slug: 'testimonial' },
  { id: 5, name: 'Bố cục full background ảnh thật', slug: 'full-background' },
  { id: 6, name: 'Bố cục so sánh trước – sau', slug: 'truoc-sau' },
  { id: 7, name: 'Bố cục timeline', slug: 'timeline' }
];

const defaultStyles: Category[] = [
  { id: 1, name: 'Hiện đại', slug: 'hien-dai' },
  { id: 2, name: 'Tối giản', slug: 'toi-gian' },
  { id: 3, name: 'Premium', slug: 'premium' },
  { id: 4, name: 'Giáo dục', slug: 'giao-duc' },
  { id: 5, name: 'Trẻ trung', slug: 'tre-trung' },
  { id: 6, name: 'Công nghệ', slug: 'cong-nghe' },
  { id: 7, name: 'Sang trọng', slug: 'sang-trong' }
];

const defaultRatios: Category[] = [
  { id: 1, name: '1:1', width: 1080, height: 1080, slug: '1-1' },
  { id: 2, name: '4:5', width: 1080, height: 1350, slug: '4-5' },
  { id: 3, name: '9:16', width: 1080, height: 1920, slug: '9-16' },
  { id: 4, name: '16:9', width: 1920, height: 1080, slug: '16-9' }
];

const defaultTags: Category[] = [
  { id: 1, name: 'Facebook Ads', slug: 'facebook-ads' },
  { id: 2, name: 'Giáo dục', slug: 'giao-duc-tag' },
  { id: 3, name: 'Học bổng', slug: 'hoc-bong-tag' },
  { id: 4, name: 'Tuyển sinh', slug: 'tuyen-sinh-tag' },
  { id: 5, name: 'Sự kiện', slug: 'su-kien-tag' },
  { id: 6, name: 'Cuộc thi', slug: 'cuoc-thi-tag' },
  { id: 7, name: 'Cơ sở vật chất', slug: 'co-so-vat-chat-tag' },
  { id: 8, name: 'Thể thao', slug: 'the-thao-tag' }
];

const defaultTemplates: Template[] = [
  {
    id: 1,
    title: 'Tuyển Sinh Lớp 10 FPT Schools',
    description: 'Mẫu poster tuyển sinh hiện đại giới thiệu hình ảnh năng động và thông tin học phí ưu đãi.',
    prompt: 'Design a high school admissions poster for FPT Schools. Show modern campus building, happy Vietnamese high school students in uniforms. Use brand colors orange #F26522 and navy blue. Energetic mood.',
    image_url: '/images/tuyen_sinh.png',
    layout_id: 1,
    style_id: 1,
    ratio_id: 1,
    status: 'published',
    created_at: '2026-05-01T12:00:00Z',
    published_at: '2026-05-01T12:00:00Z',
    view_count: 342,
    copy_count: 89,
    favorite_count: 45,
    tags: ['Tuyển sinh', 'Giáo dục', 'Facebook Ads']
  },
  {
    id: 2,
    title: 'Khai Giảng Năm Học Mới',
    description: 'Poster lễ khai giảng rực rỡ với cờ hoa và bóng bay ngày tựu trường.',
    prompt: 'Design a joyful opening ceremony poster for FPT Schools. Festive colors, balloons, happy students running into school. Blue sky background, confetti, modern look.',
    image_url: '/images/khai_giang.png',
    layout_id: 2,
    style_id: 4,
    ratio_id: 1,
    status: 'published',
    created_at: '2026-05-05T12:00:00Z',
    published_at: '2026-05-05T12:00:00Z',
    view_count: 215,
    copy_count: 42,
    favorite_count: 18,
    tags: ['Sự kiện', 'Giáo dục']
  },
  {
    id: 3,
    title: 'STEM Innovation Day',
    description: 'Banner quảng bá cuộc thi công nghệ và chế tạo robotics học đường.',
    prompt: 'Futuristic STEM competition poster for FPT Schools. Vietnamese students building a glowing blue robot in a modern laboratory. Electric colors, dark background.',
    image_url: '/images/robotics.png',
    layout_id: 2,
    style_id: 6,
    ratio_id: 4,
    status: 'published',
    created_at: '2026-05-10T12:00:00Z',
    published_at: '2026-05-10T12:00:00Z',
    view_count: 512,
    copy_count: 124,
    favorite_count: 67,
    tags: ['Cuộc thi', 'Sự kiện']
  },
  {
    id: 4,
    title: 'Thông báo Học Bổng 100%',
    description: 'Poster danh giá công bố chương trình học bổng tài năng trẻ.',
    prompt: 'Elegant scholarship announcement poster for FPT Schools. Golden trophy, green and gold theme, confident Vietnamese student holding acceptance letter.',
    image_url: '/images/hoc_bong.png',
    layout_id: 1,
    style_id: 3,
    ratio_id: 2,
    status: 'published',
    created_at: '2026-05-12T12:00:00Z',
    published_at: '2026-05-12T12:00:00Z',
    view_count: 198,
    copy_count: 37,
    favorite_count: 22,
    tags: ['Học bổng', 'Tuyển sinh']
  },
  {
    id: 5,
    title: 'English Camp 2026',
    description: 'Trại hè tiếng Anh sôi động với các hoạt động giao lưu quốc tế ngoài trời.',
    prompt: 'English Camp promotional poster for FPT Schools. Outdoor campsite, international flags, students singing and playing acoustic guitar. Cheerful bright sunshine colors.',
    image_url: '/images/english_camp.png',
    layout_id: 2,
    style_id: 5,
    ratio_id: 1,
    status: 'published',
    created_at: '2026-05-14T12:00:00Z',
    published_at: '2026-05-14T12:00:00Z',
    view_count: 287,
    copy_count: 56,
    favorite_count: 31,
    tags: ['Sự kiện', 'Giáo dục']
  },
  {
    id: 6,
    title: 'Showcase Cơ Sở Vật Chất',
    description: 'Banner giới thiệu khuôn viên trường học chuẩn quốc tế.',
    prompt: 'Modern international school campus panoramic tour poster. Swimming pool, indoor basketball court, clean grass fields, students walking around.',
    image_url: '/images/co_so_vat_chat.png',
    layout_id: 5,
    style_id: 3,
    ratio_id: 4,
    status: 'published',
    created_at: '2026-05-15T12:00:00Z',
    published_at: '2026-05-15T12:00:00Z',
    view_count: 405,
    copy_count: 98,
    favorite_count: 53,
    tags: ['Cơ sở vật chất', 'Giáo dục']
  }
];

// Helper to initialize LocalStorage storage keys
function initLocalStorage() {
  if (typeof window === 'undefined') return;
  if (!localStorage.getItem('fsc_layouts')) localStorage.setItem('fsc_layouts', JSON.stringify(defaultLayouts));
  if (!localStorage.getItem('fsc_styles')) localStorage.setItem('fsc_styles', JSON.stringify(defaultStyles));
  if (!localStorage.getItem('fsc_ratios')) localStorage.setItem('fsc_ratios', JSON.stringify(defaultRatios));
  if (!localStorage.getItem('fsc_tags')) localStorage.setItem('fsc_tags', JSON.stringify(defaultTags));
  if (!localStorage.getItem('fsc_prompts')) localStorage.setItem('fsc_prompts', JSON.stringify(defaultTemplates));
  if (!localStorage.getItem('fsc_favorites')) localStorage.setItem('fsc_favorites', JSON.stringify([]));
}

// Generic DB Functions
export async function getLayouts(): Promise<Category[]> {
  initLocalStorage();
  if (isSupabase && supabase) {
    const { data } = await supabase.from('layouts').select('*').order('name');
    return data || [];
  } else {
    if (typeof window === 'undefined') return defaultLayouts;
    return JSON.parse(localStorage.getItem('fsc_layouts') || '[]');
  }
}

export async function getStyles(): Promise<Category[]> {
  initLocalStorage();
  if (isSupabase && supabase) {
    const { data } = await supabase.from('styles').select('*').order('name');
    return data || [];
  } else {
    if (typeof window === 'undefined') return defaultStyles;
    return JSON.parse(localStorage.getItem('fsc_styles') || '[]');
  }
}

export async function getRatios(): Promise<Category[]> {
  initLocalStorage();
  if (isSupabase && supabase) {
    const { data } = await supabase.from('ratios').select('*').order('name');
    return data || [];
  } else {
    if (typeof window === 'undefined') return defaultRatios;
    return JSON.parse(localStorage.getItem('fsc_ratios') || '[]');
  }
}

export async function getTags(): Promise<Category[]> {
  initLocalStorage();
  if (isSupabase && supabase) {
    const { data } = await supabase.from('tags').select('*').order('name');
    return data || [];
  } else {
    if (typeof window === 'undefined') return defaultTags;
    return JSON.parse(localStorage.getItem('fsc_tags') || '[]');
  }
}

export async function getTemplates(status?: string): Promise<Template[]> {
  initLocalStorage();
  if (isSupabase && supabase) {
    let query = supabase.from('templates').select('*');
    if (status) {
      query = query.eq('status', status);
    }
    const { data } = await query.order('created_at', { ascending: false });
    
    // Fetch associated joins manually for simpler hydration
    const layouts = await getLayouts();
    const styles = await getStyles();
    const ratios = await getRatios();
    
    // Fetch tags association manually to avoid complex joins
    const { data: allTemplateTags } = await supabase.from('template_tags').select('*');
    const { data: allTags } = await supabase.from('tags').select('*');

    const hydrated = (data || []).map(item => {
      const lay = layouts.find(l => l.id === item.layout_id);
      const sty = styles.find(s => s.id === item.style_id);
      const rat = ratios.find(r => r.id === item.ratio_id);
      
      const tagIds = (allTemplateTags || [])
        .filter(tt => tt.template_id === item.id)
        .map(tt => tt.tag_id);
      const tagsList = (allTags || [])
        .filter(tag => tagIds.includes(tag.id))
        .map(tag => tag.name);

      return {
        ...item,
        layout_name: lay?.name,
        style_name: sty?.name,
        ratio_name: rat?.name,
        tags: tagsList
      };
    });
    return hydrated;
  } else {
    if (typeof window === 'undefined') return defaultTemplates.filter(t => !status || t.status === status);
    const list: Template[] = JSON.parse(localStorage.getItem('fsc_prompts') || '[]');
    const layouts = JSON.parse(localStorage.getItem('fsc_layouts') || '[]');
    const styles = JSON.parse(localStorage.getItem('fsc_styles') || '[]');
    const ratios = JSON.parse(localStorage.getItem('fsc_ratios') || '[]');
    
    const hydrated = list.map(item => {
      const lay = layouts.find((l: Category) => l.id === item.layout_id);
      const sty = styles.find((s: Category) => s.id === item.style_id);
      const rat = ratios.find((r: Category) => r.id === item.ratio_id);
      return {
        ...item,
        layout_name: lay?.name,
        style_name: sty?.name,
        ratio_name: rat?.name
      };
    });

    if (status) return hydrated.filter(t => t.status === status);
    return hydrated;
  }
}

export async function getTemplateById(id: number): Promise<Template | null> {
  const list = await getTemplates();
  return list.find(t => t.id === id) || null;
}

export async function saveTemplate(t: Partial<Template>): Promise<Template> {
  initLocalStorage();
  if (isSupabase && supabase) {
    const { tags, layout_name, style_name, ratio_name, ...dbTemplate } = t;
    const { data, error } = await supabase.from('templates').upsert(dbTemplate).select().single();
    if (error) throw error;
    
    if (tags && data) {
      const templateId = data.id;
      // Delete existing relationships
      await supabase.from('template_tags').delete().eq('template_id', templateId);
      
      // Link new tags
      for (const tagName of tags) {
        const trimmed = tagName.trim();
        if (!trimmed) continue;
        const slug = trimmed.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
        
        let tagId: number | null = null;
        const { data: existingTag } = await supabase.from('tags').select('id').eq('slug', slug).maybeSingle();
        if (existingTag) {
          tagId = existingTag.id;
        } else {
          const { data: newTag } = await supabase.from('tags').insert({ name: trimmed, slug }).select('id').maybeSingle();
          if (newTag) tagId = newTag.id;
        }
        
        if (tagId) {
          await supabase.from('template_tags').insert({ template_id: templateId, tag_id: tagId });
        }
      }
    }
    
    return { ...data, tags } as Template;
  } else {
    if (typeof window === 'undefined') return t as Template;
    const list: Template[] = JSON.parse(localStorage.getItem('fsc_prompts') || '[]');
    if (t.id) {
      // Edit
      const idx = list.findIndex(p => p.id === t.id);
      if (idx !== -1) {
        list[idx] = { ...list[idx], ...t } as Template;
      }
    } else {
      // Insert
      const newId = list.length > 0 ? Math.max(...list.map(p => p.id)) + 1 : 1;
      const newTemplate = {
        ...t,
        id: newId,
        created_at: new Date().toISOString(),
        view_count: 0,
        copy_count: 0,
        favorite_count: 0,
        status: t.status || 'draft'
      } as Template;
      list.push(newTemplate);
      t = newTemplate;
    }
    localStorage.setItem('fsc_prompts', JSON.stringify(list));
    return t as Template;
  }
}

export async function deleteTemplate(id: number): Promise<boolean> {
  initLocalStorage();
  if (isSupabase && supabase) {
    const { error } = await supabase.from('templates').delete().eq('id', id);
    return !error;
  } else {
    if (typeof window === 'undefined') return false;
    let list: Template[] = JSON.parse(localStorage.getItem('fsc_prompts') || '[]');
    list = list.filter(t => t.id !== id);
    localStorage.setItem('fsc_prompts', JSON.stringify(list));
    return true;
  }
}

export async function incrementMetric(id: number, field: 'view_count' | 'copy_count' | 'favorite_count'): Promise<void> {
  initLocalStorage();
  if (isSupabase && supabase) {
    // Increment field in Supabase (simple RPC or direct overwrite for MVP)
    const { data } = await supabase.from('templates').select(field).eq('id', id).single();
    if (data) {
      const currentVal = (data as any)[field] || 0;
      await supabase.from('templates').update({ [field]: currentVal + 1 }).eq('id', id);
    }
  } else {
    if (typeof window === 'undefined') return;
    const list: Template[] = JSON.parse(localStorage.getItem('fsc_prompts') || '[]');
    const idx = list.findIndex(t => t.id === id);
    if (idx !== -1) {
      list[idx][field] = (list[idx][field] || 0) + 1;
      localStorage.setItem('fsc_prompts', JSON.stringify(list));
    }
  }
}

// Category CRUD helpers
export async function addCategory(type: 'layouts' | 'styles' | 'tags' | 'ratios', name: string, extra?: any): Promise<Category> {
  initLocalStorage();
  const slug = name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  
  if (isSupabase && supabase) {
    const payload = { name, slug, ...extra };
    const { data, error } = await supabase.from(type).insert(payload).select().single();
    if (error) throw error;
    return data;
  } else {
    if (typeof window === 'undefined') return { id: 1, name, slug } as Category;
    const key = `fsc_${type}`;
    const list: Category[] = JSON.parse(localStorage.getItem(key) || '[]');
    const newId = list.length > 0 ? Math.max(...list.map(i => i.id)) + 1 : 1;
    const newItem = { id: newId, name, slug, ...extra };
    list.push(newItem);
    localStorage.setItem(key, JSON.stringify(list));
    return newItem;
  }
}

export async function deleteCategory(type: 'layouts' | 'styles' | 'tags' | 'ratios', id: number): Promise<boolean> {
  initLocalStorage();
  if (isSupabase && supabase) {
    const { error } = await supabase.from(type).delete().eq('id', id);
    return !error;
  } else {
    if (typeof window === 'undefined') return false;
    const key = `fsc_${type}`;
    let list: Category[] = JSON.parse(localStorage.getItem(key) || '[]');
    list = list.filter(item => item.id !== id);
    localStorage.setItem(key, JSON.stringify(list));
    return true;
  }
}

// Favorites persistence
export function getFavorites(): number[] {
  if (typeof window === 'undefined') return [];
  initLocalStorage();
  return JSON.parse(localStorage.getItem('fsc_favorites') || '[]');
}

export function toggleFavorite(id: number): boolean {
  if (typeof window === 'undefined') return false;
  initLocalStorage();
  const list = getFavorites();
  const idx = list.indexOf(id);
  let favorited = false;
  if (idx === -1) {
    list.push(id);
    favorited = true;
    incrementMetric(id, 'favorite_count');
  } else {
    list.splice(idx, 1);
    favorited = false;
  }
  localStorage.setItem('fsc_favorites', JSON.stringify(list));
  return favorited;
}


// ===== AUTH CHECK =====
(function() {
  const isLoginPage = window.location.pathname.includes('login.html');
  const isAdminPage = window.location.pathname.includes('admin');
  if (isAdminPage && !isLoginPage) {
    if (localStorage.getItem('fsc_admin_logged') !== 'true') {
      window.location.href = 'login.html';
    }
  }
})();

function logoutAdmin(e) {
  if (e) e.preventDefault();
  localStorage.removeItem('fsc_admin_logged');
  window.location.href = 'index.html';
}

// ===== DATA =====
const defaultPrompts = [
  {
    id: 1,
    title: 'Admissions Open 2025',
    desc: 'Poster tuyển sinh với học sinh đồng phục FPT Schools trước cổng trường hiện đại.',
    category: 'tuyen-sinh',
    tags: ['tuyen-sinh'],
    tool: 'GPT-4o',
    toolKey: 'gpt4o',
    ratio: '1:1',
    img: 'images/tuyen_sinh.png',
    date: '2025-05-20',
    prompt: `Create a vibrant admissions poster for FPT Schools 2025.
Show Vietnamese high school students in white FPT Schools uniforms standing confidently in front of a modern school campus.
Include bold text "2025 Admissions Open" and "Shape the future. Start your journey today!"
Add an orange call-to-action button labeled "Apply Now".
Brand colors: orange (#F26522) and navy blue (#003087).
Clean white background, professional and energetic mood.
Square format 1:1.`
  },
  {
    id: 2,
    title: 'Lễ Khai Giảng 2025',
    desc: 'Poster khai giảng rực rỡ với học sinh vui mừng và bóng bay đầy màu sắc.',
    category: 'su-kien',
    tags: ['su-kien'],
    tool: 'GPT-4o',
    toolKey: 'gpt4o',
    ratio: '1:1',
    img: 'images/khai_giang.png',
    date: '2025-05-18',
    prompt: `Design a joyful opening ceremony poster for FPT Schools 2025.
Feature happy Vietnamese students in school uniforms jumping with colorful balloons.
Bold headline "Lễ Khai Giảng 2025" with festive typography.
FPT Schools logo top left. Bright, celebratory orange and blue color scheme.
Confetti falling from above. Energetic and welcoming atmosphere.
Square 1:1 format.`
  },
  {
    id: 3,
    title: 'STEM Innovation Day',
    desc: 'Banner cuộc thi robotics công nghệ với học sinh lập trình robot trong lab hiện đại.',
    category: 'cuoc-thi',
    tags: ['cuoc-thi'],
    tool: 'Midjourney',
    toolKey: 'midjourney',
    ratio: '16:9',
    img: 'images/robotics.png',
    date: '2025-05-15',
    prompt: `Create a futuristic STEM Innovation Day promotional banner for FPT Schools.
Show Vietnamese students engaging in hands-on science and technology activities in a modern lab.
Bold title "STEM INNOVATION DAY" with subline "Explore. Experiment. Excel."
Dark navy background with electric blue glowing robot accents.
FPT Schools logo in corner. Forward-thinking and inspirational mood.
Landscape 16:9 format.`
  },
  {
    id: 4,
    title: 'Học Bổng 100% - 2025',
    desc: 'Social media post thông báo học bổng với nữ sinh cầm thư và cúp vàng.',
    category: 'hoc-bong',
    tags: ['hoc-bong'],
    tool: 'GPT-4o',
    toolKey: 'gpt4o',
    ratio: '4:5',
    img: 'images/hoc_bong.png',
    date: '2025-05-12',
    prompt: `Design a scholarship announcement for FPT Schools 2025.
Feature a Vietnamese female student holding an acceptance letter and golden trophy.
Bold text "Học Bổng Lên Tới 100%" prominently displayed.
Green and gold accent colors to convey achievement and success.
FPT Schools branding. Clean white background.
Portrait 4:5 format.`
  },
  {
    id: 5,
    title: 'English Camp 2025',
    desc: 'Poster trại hè tiếng Anh sôi động với học sinh hoạt động ngoài trời, cờ quốc tế.',
    category: 'su-kien',
    tags: ['su-kien'],
    tool: 'DALL·E 3',
    toolKey: 'dalle3',
    ratio: '1:1',
    img: 'images/english_camp.png',
    date: '2025-05-10',
    prompt: `Create a vibrant English Camp summer poster for FPT Schools 2025.
Show Vietnamese students doing fun outdoor activities — singing, playing games, group activities.
International flags from many countries decorating the scene.
Bright cheerful colors: sky blue, sunshine yellow, coral orange.
Text: "English Camp 2025 – Bright Beginnings, Big Futures"
Square 1:1 format, fun and energetic mood.`
  },
  {
    id: 6,
    title: 'Cơ Sở Vật Chất Hiện Đại',
    desc: 'Banner showcase toàn cảnh trường với hồ bơi, sân thể thao, thư viện chuẩn quốc tế.',
    category: 'co-so',
    tags: ['co-so'],
    tool: 'DALL·E 3',
    toolKey: 'dalle3',
    ratio: '16:9',
    img: 'images/co_so_vat_chat.png',
    date: '2025-05-08',
    prompt: `Create a facilities showcase banner for FPT Schools.
Show panoramic view of a modern international school campus in Vietnam.
Include swimming pool, sports courts, high-tech library, and green spaces.
Students walking and enjoying the campus.
Text overlay: "Campus Tour Experience FPT Schools – See. Feel. Belong."
Bright natural daylight, aspirational and premium feel.
Landscape 16:9 format.`
  },
  {
    id: 7,
    title: 'Sports Activities',
    desc: 'Banner thể thao với học sinh thi đấu bóng đá năng động và nhiệt huyết.',
    category: 'the-thao',
    tags: ['the-thao'],
    tool: 'DALL·E 3',
    toolKey: 'dalle3',
    ratio: '16:9',
    img: 'images/robotics.png',
    date: '2025-05-05',
    prompt: `Design a sports activities banner for FPT Schools.
Feature Vietnamese students playing soccer in FPT Schools orange uniforms.
Dynamic action shot — students running, passing, celebrating a goal.
Bold text: "Stronger Together – Active. Confident. Unstoppable."
Orange and blue team colors, outdoor sports field background.
FPT Schools logo prominently displayed.
Landscape 16:9 format.`
  },
  {
    id: 8,
    title: 'Parent Testimonial',
    desc: 'Poster tin tưởng với phụ huynh và học sinh chia sẻ cảm xúc thật.',
    category: 'tuyen-sinh',
    tags: ['tuyen-sinh'],
    tool: 'GPT-4o',
    toolKey: 'gpt4o',
    ratio: '1:1',
    img: 'images/tuyen_sinh.png',
    date: '2025-05-01',
    prompt: `Create a warm parent testimonial poster for FPT Schools.
Show a Vietnamese mother and child sharing a genuine heartfelt moment.
Soft, natural indoor lighting with soft pastel tones.
Text overlay: "Parent Testimonial – Real stories. Real impact."
FPT Schools logo. Trustworthy, emotional, and authentic feel.
Quotes styling with speech bubble design elements.
Square 1:1 format.`
  }
];

let prompts = [];
try {
  const stored = localStorage.getItem('fsc_prompts');
  if (stored) {
    prompts = JSON.parse(stored);
  } else {
    prompts = [...defaultPrompts];
    localStorage.setItem('fsc_prompts', JSON.stringify(prompts));
  }
} catch(e) {
  prompts = [...defaultPrompts];
}

// ===== STATE =====
let currentModalId = null;
let activeTagFilters = [];
let activeToolFilter = null;
let activeRatioFilter = null;
let currentSort = 'newest';
let searchQuery = '';

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderCards();
  setupSearch();
  setupKeyboard();
});

// ===== RENDER =====
function renderCards() {
  const grid = document.getElementById('gallery-grid');
  const empty = document.getElementById('empty-state');
  if (!grid) return;

  let filtered = [...prompts];

  // search
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.tags.some(t => t.includes(q))
    );
  }

  // tag filter
  if (activeTagFilters.length > 0) {
    filtered = filtered.filter(p =>
      activeTagFilters.some(t => p.tags.includes(t))
    );
  }

  // tool filter
  if (activeToolFilter) {
    filtered = filtered.filter(p => p.toolKey === activeToolFilter);
  }

  // ratio filter
  if (activeRatioFilter) {
    filtered = filtered.filter(p => p.ratio === activeRatioFilter);
  }

  // sort
  if (currentSort === 'newest') filtered.sort((a,b) => new Date(b.date) - new Date(a.date));
  else if (currentSort === 'oldest') filtered.sort((a,b) => new Date(a.date) - new Date(b.date));
  else if (currentSort === 'az') filtered.sort((a,b) => a.title.localeCompare(b.title));

  if (filtered.length === 0) {
    grid.innerHTML = '';
    if (empty) empty.style.display = 'block';
    return;
  }
  if (empty) empty.style.display = 'none';

  const isAdmin = document.body.classList.contains('admin-view');

  grid.innerHTML = filtered.map(p => `
    <div class="card" id="card-${p.id}" onclick="openModal(${p.id})">
      <div class="card-img-wrap">
        <img src="${p.img}" alt="${p.title}" loading="lazy" />
        ${isAdmin ? `
          <button class="card-delete-badge" title="Xoá Prompt" onclick="event.stopPropagation(); deletePrompt(${p.id})">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
          </button>
        ` : ''}
        <div class="card-overlay">
          <button class="btn-preview" onclick="event.stopPropagation();openModal(${p.id})">View Details</button>
        </div>
      </div>
      <div class="card-body">
        <div class="card-tags">
          ${p.tags.map(t => `<span class="tag-chip tag-${t}">${tagLabel(t)}</span>`).join('')}
        </div>
        <h3 class="card-title">${p.title}</h3>
        <div class="card-tool-row">
          <span class="tool-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            ${p.tool}
          </span>
          <span class="ratio-badge">${p.ratio}</span>
        </div>
        <button class="card-copy-btn" onclick="event.stopPropagation();copyPrompt(${p.id})">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>
          Copy Prompt
        </button>
      </div>
    </div>
  `).join('');
}

function deletePrompt(id) {
  if (!confirm('Bạn có chắc chắn muốn xoá mẫu prompt này?')) return;
  prompts = prompts.filter(p => p.id !== id);
  localStorage.setItem('fsc_prompts', JSON.stringify(prompts));
  renderCards();
  showToast('Đã xoá prompt thành công!', 'success');
}

function tagLabel(t) {
  const map = {
    'tuyen-sinh':'Tuyển sinh','su-kien':'Sự kiện','cuoc-thi':'Cuộc thi',
    'hoc-bong':'Học bổng','co-so':'Cơ sở vật chất','the-thao':'Thể thao'
  };
  return map[t] || t;
}

// ===== SEARCH =====
function setupSearch() {
  const topSearch = document.getElementById('search-input');
  const inlineSearch = document.getElementById('search-inline');
  [topSearch, inlineSearch].forEach(el => {
    if (!el) return;
    el.addEventListener('input', e => {
      searchQuery = e.target.value;
      renderCards();
    });
  });
}

// ===== FILTERS =====
function toggleDropdown(id) {
  const menus = document.querySelectorAll('.dropdown-menu');
  menus.forEach(m => {
    if (m.id !== id + '-menu') m.classList.remove('open');
  });
  const menu = document.getElementById(id + '-menu');
  if (menu) menu.classList.toggle('open');
}

document.addEventListener('click', e => {
  if (!e.target.closest('.filter-dropdown')) {
    document.querySelectorAll('.dropdown-menu').forEach(m => m.classList.remove('open'));
  }
});

function applyTagFilter() {
  const checked = document.querySelectorAll('#tags-menu input:checked');
  activeTagFilters = Array.from(checked).map(c => c.value);
  renderCards();
}
function applyToolFilter() {
  const checked = document.querySelectorAll('#aitool-menu input:checked');
  activeToolFilter = checked.length > 0 ? checked[0].value : null;
  renderCards();
}
function applyRatioFilter() {
  const checked = document.querySelectorAll('#ratio-menu input:checked');
  activeRatioFilter = checked.length > 0 ? checked[0].value : null;
  renderCards();
}
function setSort(s) {
  currentSort = s;
  document.querySelectorAll('#sort-menu .dd-item').forEach(el => el.classList.remove('dd-active'));
  event.target.classList.add('dd-active');
  document.getElementById('sort-menu').classList.remove('open');
  renderCards();
}

// ===== MODAL =====
function openModal(id) {
  const p = prompts.find(x => x.id === id);
  if (!p) return;
  currentModalId = id;

  document.getElementById('modal-img').src = p.img;
  document.getElementById('modal-img').alt = p.title;
  document.getElementById('modal-title').textContent = p.title;
  document.getElementById('modal-desc').textContent = p.desc;
  document.getElementById('modal-prompt-text').textContent = p.prompt;

  // meta row
  const metaRow = document.getElementById('modal-meta-row');
  if (metaRow) {
    metaRow.innerHTML = p.tags.map(t =>
      `<span class="tag-chip tag-${t}">${tagLabel(t)}</span>`
    ).join('') + `<span class="ratio-badge">${p.ratio}</span>`;
  }

  // detail grid
  const detailGrid = document.getElementById('modal-detail-grid');
  if (detailGrid) {
    detailGrid.innerHTML = `
      <div class="detail-item">
        <div class="detail-label">AI Tool</div>
        <div class="detail-value">${p.tool}</div>
      </div>
      <div class="detail-item">
        <div class="detail-label">Aspect Ratio</div>
        <div class="detail-value">${p.ratio}</div>
      </div>
      <div class="detail-item">
        <div class="detail-label">Category</div>
        <div class="detail-value">${tagLabel(p.category)}</div>
      </div>
      <div class="detail-item">
        <div class="detail-label">Created At</div>
        <div class="detail-value">${p.date}</div>
      </div>
    `;
  }

  // reset copy btn
  const copyBtn = document.getElementById('modal-copy-btn');
  const copyLabel = document.getElementById('modal-copy-label');
  if (copyBtn) copyBtn.classList.remove('copied');
  if (copyLabel) copyLabel.textContent = 'Copy Prompt';

  document.getElementById('modal-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
  currentModalId = null;
}

function copyPromptFromModal() {
  if (!currentModalId) return;
  const p = prompts.find(x => x.id === currentModalId);
  if (!p) return;
  copyToClipboard(p.prompt);
  const btn = document.getElementById('modal-copy-btn');
  const label = document.getElementById('modal-copy-label');
  if (btn) btn.classList.add('copied');
  if (label) label.textContent = 'Copied!';
  showToast('Đã copy prompt!', 'success');
  setTimeout(() => {
    if (btn) btn.classList.remove('copied');
    if (label) label.textContent = 'Copy Prompt';
  }, 2000);
}

function copyPrompt(id) {
  const p = prompts.find(x => x.id === id);
  if (!p) return;
  copyToClipboard(p.prompt);
  showToast('Đã copy prompt!', 'success');
}

function copyToClipboard(text) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
}
function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  document.body.removeChild(ta);
}

// ===== TOAST =====
function showToast(msg, type) {
  const toast = document.getElementById('toast');
  const text = document.getElementById('toast-text');
  if (!toast) return;
  if (text) text.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// ===== KEYBOARD =====
function setupKeyboard() {
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      const s = document.getElementById('search-input');
      if (s) s.focus();
    }
  });
}


// ===== UPLOAD PAGE JS =====
let uploadedImageData = null;
const tags = [];

function updateCharCount(el, countId, max) {
  const counter = document.getElementById(countId);
  if (counter) counter.textContent = el.value.length;
}

function handleTagInput(e) {
  if (e.key === 'Enter' || e.key === ',') {
    e.preventDefault();
    const input = document.getElementById('tag-input');
    const val = input.value.trim().replace(/,$/, '');
    if (val && !tags.includes(val)) {
      tags.push(val);
      renderTags();
    }
    input.value = '';
  }
}

function renderTags() {
  const list = document.getElementById('tags-list');
  if (!list) return;
  list.innerHTML = tags.map((t, i) => `
    <span class="tag-pill">
      ${t}
      <span class="tag-pill-remove" onclick="removeTag(${i})">×</span>
    </span>
  `).join('');
}

function removeTag(i) {
  tags.splice(i, 1);
  renderTags();
}

function handleDragOver(e) {
  e.preventDefault();
  document.getElementById('upload-dropzone').classList.add('drag-over');
}
function handleDragLeave(e) {
  document.getElementById('upload-dropzone').classList.remove('drag-over');
}
function handleDrop(e) {
  e.preventDefault();
  document.getElementById('upload-dropzone').classList.remove('drag-over');
  const file = e.dataTransfer.files[0];
  if (file && file.type.startsWith('image/')) processImage(file);
}
function handleFileSelect(e) {
  const file = e.target.files[0];
  if (file) processImage(file);
}
function processImage(file) {
  const reader = new FileReader();
  reader.onload = ev => {
    uploadedImageData = ev.target.result;
    const img = document.getElementById('preview-img');
    const placeholder = document.getElementById('preview-placeholder');
    const removeBtn = document.getElementById('btn-remove-img');
    img.src = uploadedImageData;
    img.style.display = 'block';
    if (placeholder) placeholder.style.display = 'none';
    if (removeBtn) removeBtn.style.display = 'flex';
  };
  reader.readAsDataURL(file);
}
function removeImage() {
  uploadedImageData = null;
  const img = document.getElementById('preview-img');
  const placeholder = document.getElementById('preview-placeholder');
  const removeBtn = document.getElementById('btn-remove-img');
  img.src = '';
  img.style.display = 'none';
  if (placeholder) placeholder.style.display = 'flex';
  if (removeBtn) removeBtn.style.display = 'none';
  document.getElementById('img-file-input').value = '';
}

function validateForm() {
  const title = document.getElementById('prompt-title').value.trim();
  const promptText = document.getElementById('prompt-text').value.trim();
  const tool = document.getElementById('ai-tool').value;
  const category = document.getElementById('category').value;
  if (!title) { alert('Vui lòng nhập Title.'); return false; }
  if (!promptText) { alert('Vui lòng nhập Prompt Text.'); return false; }
  if (!tool) { alert('Vui lòng chọn AI Tool.'); return false; }
  if (!category) { alert('Vui lòng chọn Category.'); return false; }
  return true;
}

function saveDraft() {
  showToast('Draft saved!', 'success');
}

function publishPrompt() {
  if (!validateForm()) return;
  showToast('Prompt published successfully!', 'success');
  setTimeout(() => { window.location.href = 'admin.html'; }, 1500);
}

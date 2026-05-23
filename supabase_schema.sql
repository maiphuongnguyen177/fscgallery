-- SQL Schema for FSC Gallery
-- Create database tables for layout, style, ratios, tags, and templates

-- 1. Create Layouts table
CREATE TABLE IF NOT EXISTS layouts (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    slug VARCHAR(255) NOT NULL UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Create Styles table
CREATE TABLE IF NOT EXISTS styles (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    slug VARCHAR(255) NOT NULL UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Create Ratios table
CREATE TABLE IF NOT EXISTS ratios (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    width INT NOT NULL,
    height INT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Create Tags table
CREATE TABLE IF NOT EXISTS tags (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. Create Templates table
CREATE TABLE IF NOT EXISTS templates (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    prompt TEXT NOT NULL,
    image_url TEXT,
    layout_id INT REFERENCES layouts(id) ON DELETE SET NULL,
    style_id INT REFERENCES styles(id) ON DELETE SET NULL,
    ratio_id INT REFERENCES ratios(id) ON DELETE SET NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'draft', -- draft, generating, pending_review, published, rejected, archived
    created_by VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    published_at TIMESTAMP WITH TIME ZONE,
    view_count INT DEFAULT 0,
    copy_count INT DEFAULT 0,
    favorite_count INT DEFAULT 0
);

-- 6. Create Template_tags join table
CREATE TABLE IF NOT EXISTS template_tags (
    template_id INT REFERENCES templates(id) ON DELETE CASCADE,
    tag_id INT REFERENCES tags(id) ON DELETE CASCADE,
    PRIMARY KEY (template_id, tag_id)
);

-- 7. Create AI Generations table
CREATE TABLE IF NOT EXISTS ai_generations (
    id SERIAL PRIMARY KEY,
    template_id INT REFERENCES templates(id) ON DELETE SET NULL,
    input_brief TEXT,
    generated_metadata JSONB,
    generated_prompt TEXT,
    generated_image_url TEXT,
    status VARCHAR(50) DEFAULT 'success',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 8. Create Users table (matching Supabase auth or custom auth)
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) NOT NULL UNIQUE,
    full_name VARCHAR(255),
    role VARCHAR(50) NOT NULL DEFAULT 'user', -- admin, editor, user
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Seed Data: Layouts
INSERT INTO layouts (name, description, slug) VALUES
('Bố cục ưu đãi / khuyến mãi', 'Poster quảng cáo ưu đãi hoặc voucher giảm giá.', 'uu-dai'),
('Bố cục poster sự kiện', 'Poster quảng bá các sự kiện của trường học.', 'su-kien-layout'),
('Bố cục bảng thông tin', 'Thiết kế trực quan hóa thông tin hoặc lịch học.', 'bang-thong-tin'),
('Bố cục testimonial', 'Bố cục trích dẫn ý kiến phụ huynh và học sinh.', 'testimonial'),
('Bố cục full background ảnh thật', 'Sử dụng hình ảnh thực tế phủ toàn nền.', 'full-background'),
('Bố cục so sánh trước – sau', 'So sánh hai mặt ảnh đối lập.', 'truoc-sau'),
('Bố cục timeline', 'Sơ đồ tiến trình phát triển và các cột mốc.', 'timeline')
ON CONFLICT (slug) DO NOTHING;

-- Seed Data: Styles
INSERT INTO styles (name, description, slug) VALUES
('Hiện đại', 'Thiết kế tối tân, chuyên nghiệp, bắt kịp xu thế.', 'hien-dai'),
('Tối giản', 'Ít chi tiết thừa, tập trung vào chủ đề chính.', 'toi-gian'),
('Premium', 'Phong cách sang trọng, chất lượng vượt trội.', 'premium'),
('Giáo dục', 'Phong cách đặc trưng khối học đường, thân thiện.', 'giao-duc'),
('Trẻ trung', 'Sử dụng màu sắc năng động, tươi sáng.', 'tre-trung'),
('Công nghệ', 'Gam màu tối kết hợp neon glow hiện đại.', 'cong-nghe'),
('Sang trọng', 'Đẳng cấp và chỉn chu đến từng chi tiết.', 'sang-trong')
ON CONFLICT (slug) DO NOTHING;

-- Seed Data: Ratios
INSERT INTO ratios (name, width, height) VALUES
('1:1', 1080, 1080),
('4:5', 1080, 1350),
('9:16', 1080, 1920),
('16:9', 1920, 1080)
ON CONFLICT (name) DO NOTHING;

-- Seed Data: Tags
INSERT INTO tags (name, slug) VALUES
('Facebook Ads', 'facebook-ads'),
('Giáo dục', 'giao-duc-tag'),
('Học bổng', 'hoc-bong-tag'),
('Tuyển sinh', 'tuyen-sinh-tag'),
('Sự kiện', 'su-kien-tag'),
('Cuộc thi', 'cuoc-thi-tag'),
('Cơ sở vật chất', 'co-so-vat-chat-tag'),
('Thể thao', 'the-thao-tag')
ON CONFLICT (slug) DO NOTHING;

-- 9. Disable RLS for development mode (allows public access)
ALTER TABLE layouts DISABLE ROW LEVEL SECURITY;
ALTER TABLE styles DISABLE ROW LEVEL SECURITY;
ALTER TABLE ratios DISABLE ROW LEVEL SECURITY;
ALTER TABLE tags DISABLE ROW LEVEL SECURITY;
ALTER TABLE templates DISABLE ROW LEVEL SECURITY;
ALTER TABLE template_tags DISABLE ROW LEVEL SECURITY;
ALTER TABLE ai_generations DISABLE ROW LEVEL SECURITY;
ALTER TABLE users DISABLE ROW LEVEL SECURITY;


import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const apiKey = process.env.OPENAI_API_KEY || '';
const openai = apiKey ? new OpenAI({ apiKey }) : null;

export async function POST(req: Request) {
  try {
    const { layout, style, ratio, textOverlay, niche, notes } = await req.json();

    if (!openai) {
      // Simulate delay for AI response
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Return custom mock data based on input
      return NextResponse.json({
        title: `Mẫu ${niche} - Phong cách ${style || 'Hiện đại'}`,
        description: `Mẫu ảnh thiết kế chủ đề ${niche} với bố cục ${layout || 'Ưu đãi'} đặc sắc, thích hợp làm hình ảnh truyền thông hoặc chạy quảng cáo mạng xã hội.`,
        layout: layout || 'Bố cục ưu đãi / khuyến mãi',
        style: style || 'Hiện đại',
        ratio: ratio || '1:1',
        tags: [niche, 'Giáo dục', 'FPT Schools', layout].filter(Boolean),
        keywords: [`mẫu ảnh ${niche}`, `thiết kế ${style}`, `bố cục ${layout}`],
        cta_suggestion: 'Đăng ký ngay',
        image_prompt: `Tạo ảnh quảng cáo chủ đề ${niche} tỷ lệ ${ratio || '1:1'}, phong cách ${style || 'Hiện đại'}, bố cục ${layout || 'Ưu đãi'} nổi bật. Nội dung chữ trên ảnh: "${textOverlay}". Tông màu ấm sáng, thương hiệu màu cam và xanh.`
      });
    }

    const systemPrompt = `You are a professional AI design metadata assistant for FSC Gallery.
Return ONLY a valid JSON object matching the requested schema. Do not output markdown codeblocks. Just plain raw JSON text.

Target Schema:
{
  "title": "Short title",
  "description": "Short description of the template purpose",
  "layout": "Must match the layout type provided",
  "style": "Must match the style provided",
  "ratio": "Must match the ratio provided",
  "tags": ["Tag1", "Tag2", ...],
  "keywords": ["keyword1", "keyword2", ...],
  "cta_suggestion": "Suggested action text",
  "image_prompt": "Detailed design prompt for DALL-E 3 matching the specifications"
}`;

    const userPrompt = `Generate layout metadata for:
- Layout: ${layout}
- Style: ${style}
- Ratio: ${ratio}
- Text Overlay: ${textOverlay}
- Niche/Field: ${niche}
- Additional Notes: ${notes || 'None'}`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      response_format: { type: 'json_object' }
    });

    const resultText = completion.choices[0]?.message?.content || '{}';
    const jsonResult = JSON.parse(resultText);

    return NextResponse.json(jsonResult);
  } catch (error: any) {
    console.error('Error generating metadata:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

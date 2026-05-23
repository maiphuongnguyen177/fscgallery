import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const apiKey = process.env.OPENAI_API_KEY || '';
const openai = apiKey ? new OpenAI({ apiKey }) : null;

export async function POST(req: Request) {
  try {
    const { layout, style, ratio, textOverlay, niche, notes } = await req.json();

    const builderPrompt = `Tạo ảnh quảng cáo kích thước ${ratio || '1080x1080px'} cho chiến dịch ${niche || 'giáo dục'}. Phong cách ${style || 'hiện đại'}, pastel, thân thiện, rõ ràng. Sử dụng màu chủ đạo cam #f37021, xanh nước biển #0066b3 và xanh lá #21c45d. Bố cục ${layout || 'ưu đãi nổi bật'}, headline lớn ở trung tâm, CTA rõ ràng ở cuối ảnh. Nội dung chữ: "${textOverlay}". Thiết kế sạch, dễ đọc, phù hợp Facebook Ads. Không dùng quá nhiều element, không làm rối bố cục, không sai chính tả tiếng Việt. Ghi chú thêm: ${notes || 'không có'}.`;

    if (!openai) {
      await new Promise(resolve => setTimeout(resolve, 800));
      return NextResponse.json({ prompt: builderPrompt });
    }

    const systemPrompt = `You are an expert AI Image Prompt Builder.
Rewrite the user's requirements into a highly detailed, professional DALL-E 3 image generation prompt.
Structure it to cover:
1. Design goal (campaign, target audience)
2. Image aspect ratio / dimensions
3. Style (e.g. Modern, Minimal, Flat Vector)
4. Layout (where components, buttons, headlines are placed)
5. Exact Vietnamese text overlay rules
6. Brand colors (include orange #f37021, blue #0066b3, green)
7. Typography rules (clean, bold, highly legible sans-serif)
8. Visual illustration guidelines (friendly, campus atmosphere, students)
9. Negative instructions (no spelling errors, no layout clutter, no weird artifacts)

Keep the prompt descriptive and direct. Output ONLY the generated prompt, no markdown tags.`;

    const userPrompt = `Create a prompt based on this brief:
- Layout: ${layout}
- Style: ${style}
- Ratio: ${ratio}
- Niche: ${niche}
- Text overlay: "${textOverlay}"
- Notes: ${notes || 'none'}`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ]
    });

    const result = completion.choices[0]?.message?.content || builderPrompt;

    return NextResponse.json({ prompt: result.trim() });
  } catch (error: any) {
    console.error('Error building prompt:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

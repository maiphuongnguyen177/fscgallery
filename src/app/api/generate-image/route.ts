import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const apiKey = process.env.OPENAI_API_KEY || '';
const openai = apiKey ? new OpenAI({ apiKey }) : null;

// Map templates to layouts to show relevant fallback images
const fallbackImages = [
  '/images/tuyen_sinh.png',
  '/images/khai_giang.png',
  '/images/robotics.png',
  '/images/hoc_bong.png',
  '/images/english_camp.png',
  '/images/co_so_vat_chat.png'
];

export async function POST(req: Request) {
  try {
    const { prompt, ratio } = await req.json();

    if (!openai) {
      // Simulate rendering latency
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Select a random sample image
      const randomIndex = Math.floor(Math.random() * fallbackImages.length);
      const chosenImage = fallbackImages[randomIndex];

      return NextResponse.json({ image_url: chosenImage });
    }

    // Determine ratio parameter for DALL-E 3
    // DALL-E 3 supports: "1024x1024", "1792x1024" (landscape), "1024x1792" (portrait)
    let size = '1024x1024';
    if (ratio === '16:9') size = '1792x1024';
    else if (ratio === '9:16' || ratio === '4:5') size = '1024x1792';

    const response = await openai.images.generate({
      model: 'dall-e-3',
      prompt: prompt,
      n: 1,
      size: size as any,
      quality: 'standard'
    });

    const imageUrl = response.data?.[0]?.url || '';
    
    // Note: In Supabase mode, we could download this imageUrl and upload it to Supabase Storage bucket.
    // For local/demo and direct display, returning the hotlinked DALL-E image URL works perfectly!
    // We will return it directly.

    return NextResponse.json({ image_url: imageUrl });
  } catch (error: any) {
    console.error('Error generating image:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const path = searchParams.get('path');

    if (!path) return new NextResponse('Missing path', { status: 400 });

    // 1. جلب الملف من Supabase
    const { data, error } = await supabase.storage.from('files').download(path);

    if (error || !data) {
      return new NextResponse('File not found', { status: 404 });
    }

    // 2. تحويل الملف إلى ArrayBuffer
    const arrayBuffer = await data.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // 3. إرجاع الملف للمتصفح مع الاسم الصحيح ونوعه
    return new NextResponse(buffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `inline; filename="${path.split('/').pop()}"`,
      },
    });

  } catch (error) {
    console.error('Download Error:', error);
    return new NextResponse('Error downloading file', { status: 500 });
  }
}
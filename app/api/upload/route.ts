import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    
    // استخراج البيانات
    const title = formData.get('title') as string;
    const number = formData.get('number') as string;
    const date = formData.get('date') as string;
    const type = formData.get('type') as string;
    const category = formData.get('category') as string;
    const summary = formData.get('summary') as string;
    const file = formData.get('file') as File;

    if (!file) return NextResponse.json({ error: 'لا يوجد ملف' }, { status: 400 });

    // 1. رفع الملف
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const fileName = `decisions/${Date.now()}_${file.name}`;

    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('files')
      .upload(fileName, buffer);

    if (uploadError) throw uploadError;

    // 2. حفظ البيانات في قاعدة البيانات
    const { error: dbError } = await supabase
      .from('decisions')
      .insert({
        title,
        decision_number: number,
        decision_date: date,
        decision_type: type,
        category,
        summary,
        file_url: uploadData.path,
      });

    if (dbError) throw dbError;

    return NextResponse.json({ success: true, message: 'تم رفع القرار بنجاح' });

  } catch (error) {
    console.error('Upload Error:', error);
    return NextResponse.json({ error: 'حدث خطأ أثناء الرفع' }, { status: 500 });
  }
}
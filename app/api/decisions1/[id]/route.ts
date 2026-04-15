// app/api/decisions1/[id]/route.ts
import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY! 
);

// ملاحظة: تم تغيير نوع params إلى Promise
export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    // ⭐ الخطأ الأهم هنا: يجب استخدام await
    const { id } = await params;
    
    const idNumber = parseInt(id);

    if (isNaN(idNumber)) {
      return NextResponse.json({ error: 'رقم القرار غير صحيح' }, { status: 400 });
    }

    const formData = await req.formData();
    
    const title = formData.get('title') as string;
    const number = formData.get('number') as string;
    const date = formData.get('date') as string;
    const type = formData.get('type') as string;
    const category = formData.get('category') as string;
    const summary = formData.get('summary') as string;
    const file = formData.get('file') as File | null;

    // جلب البيانات الحالية
    const { data: currentDecision, error: fetchError } = await supabase
      .from('decisions')
      .select('file_url')
      .eq('id', idNumber)
      .single();

    if (fetchError) {
      console.error('Supabase Fetch Error:', fetchError);
      return NextResponse.json({ error: 'فشل جلب البيانات الحالية' }, { status: 500 });
    }

    if (!currentDecision) {
      return NextResponse.json({ error: 'القرار غير موجود' }, { status: 404 });
    }

    let newFileUrl = currentDecision.file_url;

    // رفع ملف جديد إن وجد
    if (file && file.size > 0) {
      if (currentDecision.file_url) {
        await supabase.storage.from('files').remove([currentDecision.file_url]);
      }

      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const fileName = `decisions/${Date.now()}_${file.name}`;

      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('files')
        .upload(fileName, buffer);

      if (uploadError) {
        console.error('Upload Error:', uploadError);
        return NextResponse.json({ error: 'فشل رفع الملف الجديد' }, { status: 500 });
      }

      newFileUrl = uploadData.path;
    }

    // تحديث البيانات
    const { error: updateError } = await supabase
      .from('decisions')
      .update({
        title,
        decision_number: number,
        decision_date: date,
        decision_type: type,
        category,
        summary,
        file_url: newFileUrl,
      })
      .eq('id', idNumber);

    if (updateError) {
      console.error('Update DB Error:', updateError);
      return NextResponse.json({ error: 'فشل تحديث البيانات' }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: 'تم تعديل القرار بنجاح' });

  } catch (error) {
    console.error('Server Error:', error);
    return NextResponse.json({ error: 'حدث خطأ داخلي في السيرفر' }, { status: 500 });
  }
}
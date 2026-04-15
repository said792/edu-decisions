import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get('q');

    let dbQuery = supabase.from('decisions').select('*').order('created_at', { ascending: false });

    // إذا كان هناك بحث، نقوم بفلترة النتائج
    if (query) {
      dbQuery = dbQuery.or(`title.ilike.%${query}%,category.ilike.%${query}%`);
    }

    const { data, error } = await dbQuery;

    if (error) throw error;

    return NextResponse.json({ decisions: data });

  } catch (error) {
    return NextResponse.json({ error: 'حدث خطأ في جلب البيانات' }, { status: 500 });
  }
}
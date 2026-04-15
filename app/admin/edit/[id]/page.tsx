'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Save, ArrowLeft, FileText, Loader2, Edit3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Navbar from '@/components/Navbar';

type Decision = {
  id: number;
  title: string;
  decision_number: string;
  decision_date: string;
  decision_type: string;
  category: string;
  summary: string;
  file_url: string;
};

export default function EditDecision() {
  const params = useParams();
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [currentFileName, setCurrentFileName] = useState<string>('');
  
  const [form, setForm] = useState({
    title: '', number: '', date: '', type: 'قرار', category: '', summary: '', file: null as File | null
  });

  // جلب بيانات القرار الحالية - التصحيح هنا
  useEffect(() => {
    const fetchDecision = async () => {
      try {
        // 1. نجلب كل القرارات من الرابط العام الموجود لديك
        const res = await fetch('/api/decisions');
        const data = await res.json();
        
        if (data.decisions) {
          // 2. نبحث عن القرار المطلوب بناءً على الـ ID
          const found = data.decisions.find((d: Decision) => d.id === Number(params.id));
          
          if (found) {
            setForm({
              title: found.title || '',
              number: found.decision_number || '',
              date: found.decision_date || '',
              type: found.decision_type || 'قرار',
              category: found.category || '',
              summary: found.summary || '',
              file: null
            });
            
            if(found.file_url) {
               const name = found.file_url.split('/').pop() || 'ملف الحالي';
               setCurrentFileName(name);
            }
          } else {
            alert('القرار غير موجود');
            router.push('/');
          }
        }
      } catch (e) {
        console.error("Error fetching decision", e);
        alert('حدث خطأ في جلب البيانات');
      } finally {
        setLoading(false);
      }
    };

    if (params.id) fetchDecision();
  }, [params.id, router]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const formData = new FormData();
    formData.append('id', String(params.id)); // إرسال الـ ID للتعريف
    formData.append('title', form.title);
    formData.append('number', form.number);
    formData.append('date', form.date);
    formData.append('type', form.type);
    formData.append('category', form.category);
    formData.append('summary', form.summary);
    
    if (form.file) {
      formData.append('file', form.file);
    }

    try {
      // تأكد من أن هذا الرابط موجود لديك أو عدله ليتوافق مع الباك إند الخاص بك
      // هنا سأرسل للرابط العام ويفترض أن الباك إند يعالج التعديل
      // أو يمكنك إنشاء route خاص للتعديل /api/update-decision
      
     const res = await fetch(`/api/decisions1/${params.id}`, { 
  method: 'PUT', 
  body: formData 
});
      
      const data = await res.json();
      if (data.success) {
        alert('✅ تم تعديل القرار بنجاح');
        router.push('/');
      } else {
        alert('❌ فشل التعديل: ' + (data.error || 'قد لا يدعم الباك إند الحالي عملية التعديل مباشرة'));
      }
    } catch (e) {
      alert('❌ حدث خطأ في الاتصال');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <Loader2 className="animate-spin text-fuchsia-500 w-8 h-8" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-fuchsia-500/30">
      <Navbar />
      <div className="max-w-4xl mx-auto p-6 relative">
        <Button 
          variant="ghost" 
          onClick={() => router.back()} 
          className="mb-8 text-slate-400 hover:text-white hover:bg-white/10 pr-0 rounded-xl transition-all flex items-center gap-2"
        >
          <ArrowLeft size={20} /> عودة
        </Button>

        <Card className="bg-slate-900/60 border border-fuchsia-500/20 backdrop-blur-xl shadow-[0_0_50px_-10px_rgba(192,38,211,0.15)] rounded-3xl overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-orange-500"></div>

          <CardHeader className="border-b border-white/5 pb-8 pt-8 px-8">
            <CardTitle className="flex items-center gap-3 text-2xl font-bold">
              <div className="p-3 bg-gradient-to-br from-violet-600 to-fuchsia-600 rounded-2xl shadow-lg shadow-fuchsia-500/20">
                <Edit3 className="text-white w-6 h-6" />
              </div>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                تعديل بيانات القرار
              </span>
            </CardTitle>
          </CardHeader>
          
          <CardContent className="pt-8 px-8 pb-8">
            <form onSubmit={handleUpdate} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* العنوان */}
              <div className="space-y-2 group/input">
                <label className="text-sm font-bold text-slate-300 uppercase tracking-wider text-xs">عنوان القرار</label>
                <Input 
                  value={form.title} 
                  onChange={e => setForm({...form, title: e.target.value})} 
                  required 
                  className="bg-slate-950/50 border-slate-700 text-white placeholder:text-slate-600 focus:border-fuchsia-500 focus:ring-fuchsia-500/50 transition-all h-12 rounded-xl" 
                />
              </div>

              {/* الرقم */}
              <div className="space-y-2 group/input">
                <label className="text-sm font-bold text-slate-300 uppercase tracking-wider text-xs">رقم القرار</label>
                <Input 
                  value={form.number} 
                  onChange={e => setForm({...form, number: e.target.value})} 
                  required 
                  className="bg-slate-950/50 border-slate-700 text-white placeholder:text-slate-600 focus:border-fuchsia-500 focus:ring-fuchsia-500/50 transition-all h-12 rounded-xl" 
                />
              </div>

              {/* التاريخ */}
              <div className="space-y-2 group/input">
                <label className="text-sm font-bold text-slate-300 uppercase tracking-wider text-xs">تاريخ القرار</label>
                <Input 
                  type="date" 
                  value={form.date} 
                  onChange={e => setForm({...form, date: e.target.value})} 
                  required 
                  className="bg-slate-950/50 border-slate-700 text-white focus:border-fuchsia-500 focus:ring-fuchsia-500/50 transition-all h-12 rounded-xl [color-scheme:dark]" 
                />
              </div>

              {/* النوع */}
              <div className="space-y-2 group/input">
                <label className="text-sm font-bold text-slate-300 uppercase tracking-wider text-xs">نوع القرار</label>
                <select 
                  value={form.type} 
                  onChange={e => setForm({...form, type: e.target.value})} 
                  className="w-full bg-slate-950/50 border border-slate-700 text-white p-3 rounded-xl focus:border-fuchsia-500 focus:ring-fuchsia-500/50 outline-none transition-all h-12 appearance-none cursor-pointer hover:bg-slate-900"
                >
                  <option value="قرار" className="bg-slate-900 text-white">قرار</option>
                  <option value="تعديل" className="bg-slate-900 text-white">تعديل</option>
                </select>
              </div>

              {/* التصنيف */}
              <div className="space-y-2 group/input">
                <label className="text-sm font-bold text-slate-300 uppercase tracking-wider text-xs">التصنيف</label>
                <Input 
                  value={form.category} 
                  onChange={e => setForm({...form, category: e.target.value})} 
                  required 
                  className="bg-slate-950/50 border-slate-700 text-white placeholder:text-slate-600 focus:border-fuchsia-500 focus:ring-fuchsia-500/50 transition-all h-12 rounded-xl" 
                />
              </div>

              {/* الملف */}
              <div className="space-y-2 group/input">
                <label className="text-sm font-bold text-slate-300 uppercase tracking-wider text-xs">تحديث الملف (اختياري)</label>
                <div className="relative">
                  <Input 
                    type="file" 
                    accept=".pdf,.doc,.docx,.jpg,.png" 
                    onChange={e => setForm({...form, file: e.target.files?.[0] || null})} 
                    className="bg-slate-950/50 border-slate-700 text-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-fuchsia-600/20 file:text-fuchsia-400 hover:file:bg-fuchsia-600/30 cursor-pointer h-12 rounded-xl" 
                  />
                </div>
                {currentFileName && !form.file && (
                  <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                    <FileText size={12} /> الملف الحالي: {currentFileName}
                  </p>
                )}
              </div>

              {/* الملخص */}
              <div className="md:col-span-2 space-y-2 group/input">
                <label className="text-sm font-bold text-slate-300 uppercase tracking-wider text-xs">ملخص القرار</label>
                <textarea 
                  className="w-full bg-slate-950/50 border border-slate-700 p-4 rounded-xl h-32 text-white placeholder:text-slate-600 focus:border-fuchsia-500 focus:ring-fuchsia-500/50 outline-none resize-none transition-all"
                  value={form.summary}
                  onChange={e => setForm({...form, summary: e.target.value})}
                ></textarea>
              </div>
              
              <Button 
                type="submit" 
                disabled={saving} 
                className="md:col-span-2 bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600 hover:from-violet-500 hover:via-fuchsia-500 hover:to-pink-500 text-white h-14 text-base font-bold tracking-wide shadow-[0_0_20px_rgba(192,38,211,0.4)] hover:shadow-[0_0_30px_rgba(192,38,211,0.6)] transition-all duration-300 rounded-xl border border-white/10"
              >
                {saving ? (
                  <div className="flex items-center gap-2">
                    <Loader2 className="animate-spin w-5 h-5" /> جاري حفظ التعديلات...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Save className="w-5 h-5" /> حفظ التعديلات
                  </div>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
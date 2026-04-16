'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Upload, CheckCircle, Loader2, Sparkles, List, Edit, FileText, Calendar } from 'lucide-react';
import Link from 'next/link';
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

export default function AdminPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'upload' | 'manage'>('upload'); // حالة التبويبات
  
  // حالة نموذج الرفع
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState({
    title: '', number: '', date: '', type: 'قرار', category: '', summary: '', file: null as File | null
  });

  // حالة قائمة القرارات للتبويب الثاني
  const [decisions, setDecisions] = useState<Decision[]>([]);
  const [loadingList, setLoadingList] = useState(false);

  // حماية الصفحة
  useEffect(() => {
    if (typeof window !== 'undefined' && localStorage.getItem('isAdmin') !== 'true') {
      router.push('/admin-login');
    }
  }, [router]);

  // جلب القرارات عند فتح تبويب الإدارة
  const fetchDecisions = async () => {
    setLoadingList(true);
    try {
      const res = await fetch('/api/decisions');
      const data = await res.json();
      if (data.decisions) setDecisions(data.decisions);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingList(false);
    }
  };

  // تشغيل الجلب عند التبديل لتبويب الإدارة
  useEffect(() => {
    if (activeTab === 'manage') fetchDecisions();
  }, [activeTab]);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.file) return alert('يرجى اختيار ملف');

    setUploading(true);
    const formData = new FormData();
    Object.keys(form).forEach(key => {
      // @ts-ignore
      formData.append(key, form[key]);
    });

    try {
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.success) {
        alert('✅ تمت الإضافة بنجاح');
        setForm({ title: '', number: '', date: '', type: 'قرار', category: '', summary: '', file: null });
      } else {
        alert('❌ فشل الرفع: ' + (data.error || 'خطأ غير معروف'));
      }
    } catch (e) {
      alert('❌ حدث خطأ في الاتصال');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-fuchsia-500/30">
      <Navbar />
      <div className="max-w-6xl mx-auto p-6 relative"> {/* زدت العرض قليلاً للجدول */}
        
        {/* تأثير التوهج الخلفي */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-fuchsia-600/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>

        <Card className="bg-slate-900/60 border border-slate-700/50 backdrop-blur-md shadow-2xl rounded-3xl mt-10 overflow-hidden relative min-h-150">
          
          {/* الشريط العلوي الملون */}
          <div className="h-1.5 w-full bg-linear-to-r from-blue-500 via-violet-500 to-fuchsia-500"></div>

          <CardHeader className="pb-4 pt-8 px-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              {/* العنوان */}
              <div className="flex items-center gap-3">
                <div className="p-3 bg-linear-to-br from-violet-500 to-fuchsia-600 rounded-2xl shadow-lg shadow-violet-500/25">
                  <Sparkles className="text-white w-6 h-6" />
                </div>
                <div>
                  <CardTitle className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">
                    لوحة التحكم
                  </CardTitle>
                  <p className="text-sm text-slate-400 mt-1">إدارة المحتوى والقرارات</p>
                </div>
              </div>

              {/* أزرار التبديل (Tabs) */}
              <div className="flex bg-slate-950/50 p-1 rounded-xl border border-white/5 w-full md:w-auto">
                <button
                  onClick={() => setActiveTab('upload')}
                  className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg text-sm font-bold transition-all duration-300 ${
                    activeTab === 'upload'
                      ? 'bg-linear-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/20'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Upload size={18} /> إضافة قرار
                </button>
                <button
                  onClick={() => setActiveTab('manage')}
                  className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg text-sm font-bold transition-all duration-300 ${
                    activeTab === 'manage'
                      ? 'bg-linear-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/20'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <List size={18} /> إدارة القرارات
                </button>
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="pt-6 px-8 pb-8">
            
            {/* --- التبويب الأول: نموذج الرفع --- */}
            {activeTab === 'upload' && (
              <form onSubmit={handleUpload} className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                {[ 
                  { id: 'title', label: 'عنوان القرار', placeholder: 'اكتب العنوان هنا...' },
                  { id: 'number', label: 'رقم القرار', placeholder: 'مثال: 123 لسنة 2024' },
                  { id: 'category', label: 'التصنيف', placeholder: 'كادر، امتحانات، إداري...' },
                ].map((field) => (
                  <div key={field.id} className="space-y-2">
                    <label className="text-sm font-bold text-slate-300 uppercase tracking-wider">{field.label}</label>
                    <Input 
                      placeholder={field.placeholder} 
                      value={form[field.id as keyof typeof form] as string} 
                      onChange={e => setForm({...form, [field.id]: e.target.value})} 
                      required 
                      className="bg-slate-950/50 border-slate-700 text-white placeholder:text-slate-600 focus:border-violet-500 focus:ring-violet-500/50 transition-all h-12 rounded-xl" 
                    />
                  </div>
                ))}

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-300 uppercase tracking-wider">تاريخ القرار</label>
                  <Input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} required className="bg-slate-950/50 border-slate-700 text-white focus:border-violet-500 focus:ring-violet-500/50 transition-all h-12 rounded-xl scheme-dark" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-300 uppercase tracking-wider">نوع القرار</label>
                  <select value={form.type} onChange={e => setForm({...form, type: e.target.value})} className="w-full bg-slate-950/50 border border-slate-700 text-white p-3 rounded-xl focus:border-violet-500 focus:ring-violet-500/50 outline-none transition-all h-12 appearance-none cursor-pointer hover:bg-slate-900">
                    <option value="قانون" className="bg-slate-900 text-white">قانون</option>
                    <option value="تعديل قانون" className="bg-slate-900 text-white">تعديل قانون</option>
                    <option value="قرار وزارى" className="bg-slate-900 text-white">قرار وزارى</option>
                     <option value="تعديل قرار" className="bg-slate-900 text-white">تعديل قرار</option>
                    <option value="لائحة " className="bg-slate-900 text-white">لائحة</option>
                    <option value="فتوى تشريعية" className="bg-slate-900 text-white">فتوى تشريعية</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-300 uppercase tracking-wider">الملف (PDF)</label>
                  <Input type="file" accept=".pdf,.doc,.docx,.jpg,.png" onChange={e => setForm({...form, file: e.target.files?.[0] || null})} required className="bg-slate-950/50 border-slate-700 text-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-violet-600 file:text-white hover:file:bg-violet-500 cursor-pointer h-12 rounded-xl" />
                </div>

                <div className="md:col-span-2 space-y-2">
                  <label className="text-sm font-bold text-slate-300 uppercase tracking-wider">ملخص القرار</label>
                  <textarea placeholder="اكتب ملخصاً مختصراً..." className="w-full bg-slate-950/50 border-slate-700 p-4 rounded-xl h-32 text-white placeholder:text-slate-600 focus:border-violet-500 focus:ring-violet-500/50 outline-none resize-none transition-all" value={form.summary} onChange={e => setForm({...form, summary: e.target.value})}></textarea>
                </div>
                
                <Button type="submit" disabled={uploading} className="md:col-span-2 bg-linear-to-r from-violet-600 via-fuchsia-600 to-pink-600 hover:from-violet-500 hover:via-fuchsia-500 hover:to-pink-500 text-white h-14 text-base font-bold tracking-wide shadow-[0_0_20px_rgba(192,38,211,0.4)] hover:shadow-[0_0_30px_rgba(192,38,211,0.6)] transition-all duration-300 rounded-xl border border-white/10">
                  {uploading ? <><Loader2 className="animate-spin ml-2" /> جاري الرفع...</> : <><Upload className="ml-2" /> حفظ ونشر القرار</>}
                </Button>
              </form>
            )}

            {/* --- التبويب الثاني: إدارة القرارات (جدول) --- */}
            {activeTab === 'manage' && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                {loadingList ? (
                  <div className="flex justify-center items-center py-20 text-slate-400">
                    <Loader2 className="animate-spin mr-2" /> جاري تحميل القائمة...
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-xl border border-white/5">
                    <table className="w-full text-right">
                      <thead className="bg-slate-950/50 text-slate-400 text-xs uppercase tracking-wider font-bold">
                        <tr>
                          <th className="px-6 py-4 rounded-tr-xl">عنوان القرار</th>
                          <th className="px-6 py-4">التاريخ</th>
                          <th className="px-6 py-4">التصنيف</th>
                          <th className="px-6 py-4 rounded-tl-xl text-center">إجراءات</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {decisions.length === 0 ? (
                          <tr>
                            <td colSpan={4} className="px-6 py-10 text-center text-slate-500">لا توجد قرارات مضافة بعد</td>
                          </tr>
                        ) : (
                          decisions.map((dec) => (
                            <tr key={dec.id} className="hover:bg-white/5 transition-colors group">
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                  <div className="bg-violet-500/10 p-2 rounded-lg text-violet-400">
                                    <FileText size={18} />
                                  </div>
                                  <div className="font-medium text-slate-200 truncate max-w-62.5" title={dec.title}>
                                    {dec.title}
                                  </div>
                                </div>
                              </td>
                              <td className="px-6 py-4 text-slate-400 flex items-center gap-2">
                                <Calendar size={14} /> {dec.decision_date}
                              </td>
                              <td className="px-6 py-4">
                                <span className="px-3 py-1 rounded-full text-xs bg-slate-800 text-slate-300 border border-white/10">
                                  {dec.category}
                                </span>
                              </td>
                              <td className="px-6 py-4 text-center">
                                <Link href={`/admin/edit/${dec.id}`}>
                                  <Button size="sm" variant="outline" className="border-orange-500/30 text-orange-400 hover:bg-orange-500 hover:text-white hover:border-orange-500 rounded-lg h-9 transition-all">
                                    <Edit size={16} className="ml-1" /> تعديل
                                  </Button>
                                </Link>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

          </CardContent>
        </Card>
      </div>
    </div>
  );
}
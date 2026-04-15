'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Download, Eye, ArrowLeft, Lock, User, FileText, Hash, Calendar, Sparkles, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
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

export default function DecisionDetail() {
  const params = useParams();
  const router = useRouter();
  const [decision, setDecision] = useState<Decision | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState<any>(null);

  useEffect(() => {
    const userStr = localStorage.getItem('currentUser');
    setCurrentUser(userStr ? JSON.parse(userStr) : null);

    fetch('/api/decisions')
      .then(res => res.json())
      .then(data => {
        const found = data.decisions.find((d: Decision) => d.id === Number(params.id));
        setDecision(found || null);
        setLoading(false);
      });
  }, [params.id]);

  const handleView = () => {
    if(!decision) return;
    window.open(`/api/download?path=${decision.file_url}`, '_blank');
  };

  const handleDownload = () => {
    if(!decision) return;
    window.location.href = `/api/download?path=${decision.file_url}`;
  };

  if (loading) return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-slate-400">
      <Sparkles className="animate-pulse text-fuchsia-500 w-10 h-10 mb-4" />
      <span className="text-xl font-medium">جاري تحميل البيانات...</span>
    </div>
  );
  
  if (!decision) return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-500">
      القرار غير موجود
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-fuchsia-500/30 relative">
      {/* خلفية مضيئة خفيفة */}
      <div className="absolute top-0 left-0 w-full h-[400px] bg-gradient-to-b from-violet-900/20 to-transparent pointer-events-none"></div>
      
      <Navbar />
      <div className="max-w-4xl mx-auto p-6 relative z-10">
        
        {/* زر العودة */}
        <Button 
          variant="ghost" 
          onClick={() => router.back()} 
          className="mb-8 text-slate-400 hover:text-white hover:bg-white/10 pr-0 rounded-xl transition-all"
        >
          <ArrowLeft className="ml-2" size={20} /> عودة للمكتبة
        </Button>

        {/* الكارت الرئيسي */}
        <Card className="bg-slate-900/60 border border-white/10 backdrop-blur-xl shadow-2xl overflow-hidden rounded-3xl">
          
          {/* الهيدر بتدرج لوني نابض بالحياة */}
          <CardHeader className="bg-gradient-to-r from-violet-700 via-fuchsia-700 to-indigo-700 text-white pb-12 pt-10 px-8 relative overflow-hidden">
            {/* تأثيرات زخرفية في الخلفية */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            
            <div className="relative z-10 flex flex-col gap-5">
              <div className="inline-flex items-center w-fit">
                <div className="inline-block px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-xs font-bold border border-white/20 shadow-inner text-white/90 tracking-wide uppercase">
                  {decision.decision_type}
                </div>
              </div>
              
              <CardTitle className="text-3xl md:text-4xl font-bold leading-tight text-white drop-shadow-md">
                {decision.title}
              </CardTitle>

              <div className="flex flex-wrap gap-3 text-sm text-indigo-100">
                <span className="flex items-center gap-2 bg-black/20 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/10">
                  <Hash size={16} className="text-cyan-300" /> {decision.decision_number}
                </span>
                <span className="flex items-center gap-2 bg-black/20 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/10">
                  <Calendar size={16} className="text-pink-300" /> {decision.decision_date}
                </span>
                <span className="flex items-center gap-2 bg-black/20 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/10">
                  <FileText size={16} className="text-yellow-300" /> {decision.category}
                </span>
              </div>
            </div>
          </CardHeader>

          <CardContent className="px-8 pb-10 -mt-6">
            <Card className="bg-slate-950/50 border border-white/5 shadow-xl rounded-2xl overflow-hidden backdrop-blur-sm">
              <CardContent className="p-8">
                
                {/* قسم الملخص */}
                {decision.summary ? (
                  <div className="mb-8">
                    <h3 className="font-bold text-xl text-slate-200 mb-4 flex items-center gap-3">
                      <div className="p-2 bg-yellow-500/10 rounded-lg text-yellow-400 border border-yellow-500/20">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      ملخص القرار
                    </h3>
                    <p className="text-slate-400 leading-relaxed bg-slate-900/50 p-5 rounded-xl border border-white/5 text-lg">
                      {decision.summary}
                    </p>
                  </div>
                ) : null}

                {/* قسم الوصول للملف */}
                <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-white/10 rounded-2xl bg-slate-900/30 relative overflow-hidden group">
                  
                  {/* تأثير توهج خلفي عند التحويم */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-violet-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  {currentUser ? (
                    <div className="text-center w-full max-w-md animate-in fade-in zoom-in duration-300 relative z-10">
                      <div className="inline-flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-6 py-3 rounded-full font-bold mb-8 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                        <ShieldCheck className="w-5 h-5" />
                        <span>تم تسجيل الدخول: {currentUser.name}</span>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full">
                        <Button 
                          onClick={handleView} 
                          variant="outline" 
                          className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400 h-14 text-lg rounded-xl font-bold transition-all shadow-[0_0_10px_rgba(34,211,238,0.1)] hover:shadow-[0_0_20px_rgba(34,211,238,0.3)]"
                        >
                          <Eye className="ml-2" /> معاينة فورية
                        </Button>
                        <Button 
                          onClick={handleDownload} 
                          className="bg-gradient-to-r from-fuchsia-600 to-violet-600 hover:from-fuchsia-500 hover:to-violet-500 h-14 text-lg rounded-xl font-bold shadow-[0_0_20px_rgba(192,38,211,0.4)] hover:shadow-[0_0_30px_rgba(192,38,211,0.6)] border border-white/10 transition-all"
                        >
                          <Download className="ml-2" /> تحميل الملف
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center max-w-md relative z-10">
                      <div className="bg-slate-800 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner border border-white/5">
                        <Lock className="text-slate-400" size={36} />
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-3">الوصول مقيد للأعضاء</h3>
                      <p className="text-slate-400 mb-8 leading-relaxed">
                        لضمان سلامة وخصوصية المستندات الرسمية، يرجى تسجيل الدخول للوصول إلى خيارات المعاينة والتحميل.
                      </p>
                      <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button 
                          onClick={() => router.push('/login')} 
                          variant="outline" 
                          className="rounded-xl h-12 px-8 border-slate-600 text-slate-300 hover:bg-white/5 hover:text-white hover:border-slate-500 transition-all"
                        >
                          تسجيل الدخول
                        </Button>
                        <Button 
                          onClick={() => router.push('/register')} 
                          className="bg-white text-slate-900 hover:bg-slate-200 rounded-xl h-12 px-8 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] font-bold transition-all"
                        >
                          إنشاء حساب جديد
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
'use client';
import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Loader2, Sparkles, MessageSquare, Globe, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Navbar from '@/components/Navbar';

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // إرسال البيانات إلى الباك إند
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        alert('✅ تم إرسال رسالتك بنجاح! شكراً لتواصلك معنا.');
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        alert('❌ حدث خطأ أثناء الإرسال: ' + (data.error || 'حاول مرة أخرى'));
      }
    } catch (error) {
      console.error(error);
      alert('❌ حدث خطأ في الاتصال بالسيرفر');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-fuchsia-500/30">
      <Navbar />
      <div className="max-w-7xl mx-auto p-6 relative">
        
        {/* تأثير الإضاءة الخلفية */}
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-violet-600/20 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-fuchsia-600/20 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

        {/* Header */}
        <header className="text-center pt-16 pb-12">
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 backdrop-blur-md">
            <span className="text-fuchsia-300 text-xs font-bold tracking-wider uppercase flex items-center gap-2">
              <Sparkles className="w-3 h-3" /> تواصل معنا
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-400">
              نحن هنا للمساعدة
            </span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            لديك استفسار أو اقتراح؟ لا تتردد في مراسلتنا، فريقنا جاهز للرد عليك في أقرب وقت.
          </p>
        </header>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 pb-20">
          
          {/* Left Side: Contact Info & Branding */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* معلومات الاتصال */}
            <Card className="bg-slate-900/40 border border-white/5 backdrop-blur-md p-8 rounded-3xl relative overflow-hidden group hover:border-violet-500/30 transition-all">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-500 to-fuchsia-500"></div>
              
              <h3 className="text-xl font-bold mb-6 text-white flex items-center gap-2">
                <MessageSquare className="text-fuchsia-500" /> معلومات الاتصال
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-800/50 rounded-xl text-violet-400 border border-white/5">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400 font-bold uppercase tracking-wider mb-1">البريد الإلكتروني</p>
                    <p className="text-slate-200 text-lg font-medium">saidsadik879@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-800/50 rounded-xl text-violet-400 border border-white/5">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400 font-bold uppercase tracking-wider mb-1">رقم الهاتف</p>
                    <p className="text-slate-200 text-lg font-medium">+20 1289644644</p>
                    <p className="text-slate-200 text-lg font-medium">+20 1094222737</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-slate-800/50 rounded-xl text-violet-400 border border-white/5">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400 font-bold uppercase tracking-wider mb-1">العنوان</p>
                    <p className="text-slate-200 text-lg font-medium">القاهرة، مصر</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* NEXORA SOFT Card */}
            <Card className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 border border-violet-500/20 backdrop-blur-md p-6 rounded-3xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-violet-600/10 rounded-full blur-2xl -z-10"></div>
              
              <div className="flex items-center gap-3 mb-6 border-b border-white/5 pb-4">
                <div className="p-2 bg-violet-600 rounded-lg">
                   <Globe className="text-white w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white">NEXORA SOFT</h4>
                  <p className="text-xs text-fuchsia-300 font-medium">تطوير برمجيات متقدم</p>
                </div>
              </div>

              <div className="space-y-4">
                <a 
                  href="https://www.facebook.com/people/%D8%A7%D9%84%D8%BA%D8%B1%D8%A8%D8%A7%D9%88%D9%89-%D9%84%D9%84%D8%A8%D8%B1%D9%85%D8%AC%D9%8A%D8%A7%D8%AA/61571446373174/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/50 hover:bg-blue-600/20 hover:border-blue-500/50 border border-white/5 transition-all group"
                >
                  <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400 group-hover:text-blue-500">
                    {/* تم استخدام MessageCircle هنا بدلاً من Facebook */}
                    <MessageCircle size={20} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-slate-200 group-hover:text-blue-300 transition-colors">صفحتنا على الفيس بوك</span>
                  </div>
                </a>

                <a 
                  href="https://nexora-soft-website.vercel.app/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/50 hover:bg-fuchsia-600/20 hover:border-fuchsia-500/50 border border-white/5 transition-all group"
                >
                  <div className="p-2 bg-fuchsia-500/10 rounded-lg text-fuchsia-400 group-hover:text-fuchsia-500">
                    <Globe size={20} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-slate-200 group-hover:text-fuchsia-300 transition-colors">زورو موقعنا</span>
                    <span className="text-xs text-slate-500 group-hover:text-slate-400">للحصول على المزيد من التطبيقات</span>
                  </div>
                </a>
              </div>
            </Card>

            {/* ساعات العمل */}
            <div className="p-6 bg-gradient-to-br from-violet-900/20 to-fuchsia-900/20 rounded-3xl border border-white/5 text-center">
              <p className="text-slate-300 font-medium mb-2">ساعات العمل الرسمية</p>
              <p className="text-white text-xl font-bold">الأحد - الخميس</p>
              <p className="text-fuchsia-300">9:00 ص - 4:00 م</p>
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <div className="lg:col-span-3">
            <Card className="bg-slate-900/60 border border-slate-700/50 backdrop-blur-md shadow-2xl rounded-3xl overflow-hidden relative">
              <div className="h-1.5 w-full bg-gradient-to-r from-blue-500 via-violet-500 to-fuchsia-500"></div>
              
              <CardHeader className="pb-6 pt-8 px-8">
                <CardTitle className="text-2xl font-bold text-white">
                  أرسل رسالة مباشرة
                </CardTitle>
                <p className="text-slate-400 mt-2">ستصلك الرسالة مباشرة على إيميلنا دون الحاجة لتطبيقات خارجية.</p>
              </CardHeader>
              
              <CardContent className="pt-0 px-8 pb-8">
                <form onSubmit={handleSubmit} className="space-y-5">
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-300 uppercase tracking-wider text-xs">الاسم الكامل</label>
                      <Input 
                        placeholder="اسمك هنا" 
                        value={form.name}
                        onChange={e => setForm({...form, name: e.target.value})} 
                        required 
                        className="bg-slate-950/50 border-slate-700 text-white placeholder:text-slate-600 focus:border-fuchsia-500 focus:ring-fuchsia-500/50 transition-all h-12 rounded-xl" 
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-300 uppercase tracking-wider text-xs">البريد الإلكتروني</label>
                      <Input 
                        type="email" 
                        placeholder="name@example.com" 
                        value={form.email}
                        onChange={e => setForm({...form, email: e.target.value})} 
                        required 
                        className="bg-slate-950/50 border-slate-700 text-white placeholder:text-slate-600 focus:border-fuchsia-500 focus:ring-fuchsia-500/50 transition-all h-12 rounded-xl" 
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-300 uppercase tracking-wider text-xs">موضوع الرسالة</label>
                    <Input 
                      placeholder="مثال: استفسار عن قرار" 
                      value={form.subject}
                      onChange={e => setForm({...form, subject: e.target.value})} 
                      required 
                      className="bg-slate-950/50 border-slate-700 text-white placeholder:text-slate-600 focus:border-fuchsia-500 focus:ring-fuchsia-500/50 transition-all h-12 rounded-xl" 
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-300 uppercase tracking-wider text-xs">الرسالة</label>
                    <textarea 
                      placeholder="اكتب تفاصيل رسالتك هنا..." 
                      className="w-full bg-slate-950/50 border-slate-700 p-4 rounded-xl h-40 text-white placeholder:text-slate-600 focus:border-fuchsia-500 focus:ring-fuchsia-500/50 outline-none resize-none transition-all"
                      value={form.message}
                      onChange={e => setForm({...form, message: e.target.value})}
                      required
                    ></textarea>
                  </div>

                  <Button 
                    type="submit" 
                    disabled={loading} 
                    className="w-full bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600 hover:from-violet-500 hover:via-fuchsia-500 hover:to-pink-500 text-white h-14 text-base font-bold tracking-wide shadow-[0_0_20px_rgba(192,38,211,0.4)] hover:shadow-[0_0_30px_rgba(192,38,211,0.6)] transition-all duration-300 rounded-xl border border-white/10 flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="animate-spin w-5 h-5" /> جاري الإرسال...
                      </>
                    ) : (
                      <>
                        إرسال الرسالة <Send className="w-5 h-5" />
                      </>
                    )}
                  </Button>

                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
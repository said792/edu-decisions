'use client';
import { useState, useEffect } from 'react';
import { Search, FileText, Calendar, Hash, Sparkles, ArrowLeft } from 'lucide-react';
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

export default function Home() {
  const [decisions, setDecisions] = useState<Decision[]>([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({ q: '', category: '', year: '' });

  const fetchDecisions = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/decisions');
      const data = await res.json();
      if (data.decisions) {
        let filtered = data.decisions;
        if (filters.q) filtered = filtered.filter((d: Decision) => d.title.includes(filters.q) || d.decision_number?.includes(filters.q));
        if (filters.category) filtered = filtered.filter((d: Decision) => d.category === filters.category);
        if (filters.year) filtered = filtered.filter((d: Decision) => d.decision_date?.startsWith(filters.year));
        setDecisions(filtered);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchDecisions(); }, [filters]);

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-fuchsia-500/30">
      <Navbar />
      <div className="max-w-7xl mx-auto p-6 relative">
        
        {/* تأثير الإضاءة الخلفية */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[500px] bg-violet-600/20 rounded-full blur-[120px] -z-10 pointer-events-none"></div>

        {/* Header Section */}
        <header className="mb-16 text-center pt-12 relative z-10">
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 backdrop-blur-md">
            <span className="text-violet-300 text-xs font-bold tracking-wider uppercase flex items-center gap-2">
              <Sparkles className="w-3 h-3" /> النسخة الرقمية الرسمية
            </span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-400">
              الأرشيف الوزاري
            </span>
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-600 animate-pulse">
              الشامل
            </span>
          </h1>
          
          {/* Search Bar */}
          <div className="bg-slate-900/80 backdrop-blur-xl p-2 rounded-2xl border border-white/10 shadow-2xl shadow-violet-900/20 grid grid-cols-1 md:grid-cols-4 gap-2 max-w-5xl mx-auto">
            <div className="md:col-span-2 relative group">
              <Search className="absolute right-4 top-3.5 text-slate-500 group-focus-within:text-fuchsia-400 transition-colors" size={20} />
              <Input 
                placeholder="ابحث في العناوين، الأرقام..." 
                value={filters.q}
                onChange={(e) => setFilters({...filters, q: e.target.value})}
                className="bg-slate-950/50 border-slate-700 text-white placeholder:text-slate-600 rounded-xl pr-12 h-12 focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20 transition-all"
              />
            </div>
            <div className="relative group">
              <Hash className="absolute right-3 top-3.5 text-slate-500 group-focus-within:text-fuchsia-400 pointer-events-none" size={16} />
              <Input 
                type="number" placeholder="السنة (2024)" 
                value={filters.year}
                onChange={(e) => setFilters({...filters, year: e.target.value})}
                className="bg-slate-950/50 border-slate-700 text-white placeholder:text-slate-600 rounded-xl pr-10 h-12 focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20 transition-all"
              />
            </div>
            <select 
              value={filters.category}
              onChange={(e) => setFilters({...filters, category: e.target.value})}
              className="bg-slate-950/50 border border-slate-700 text-white rounded-xl px-4 h-12 focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20 outline-none appearance-none cursor-pointer hover:bg-slate-900 transition-all"
            >
              <option value="" className="bg-slate-900 text-slate-400">كل التصنيفات</option>
              <option value="كادر" className="bg-slate-900 text-white">كادر المعلمين</option>
              <option value="امتحانات" className="bg-slate-900 text-white">امتحانات</option>
              <option value="نقل" className="bg-slate-900 text-white">النقل والانتداب</option>
              <option value="إداري" className="bg-slate-900 text-white">شئون إدارية</option>
            </select>
          </div>
        </header>

        {/* Cards Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-32">
            <div className="flex flex-col items-center gap-4">
              <Sparkles className="w-8 h-8 text-fuchsia-500 animate-pulse" />
              <span className="text-fuchsia-300 font-medium tracking-wide">جاري تحميل البيانات...</span>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
            {decisions.map((dec) => (
              <div key={dec.id} className="h-full">
                
                {/* كارت العرض */}
                <Link href={`/decision/${dec.id}`} className="group block h-full">
                  <Card className="bg-slate-900/40 border border-white/5 hover:border-fuchsia-500/50 hover:bg-slate-900/60 hover:shadow-[0_0_30px_-10px_rgba(192,38,211,0.3)] transition-all duration-300 rounded-2xl overflow-hidden h-full flex flex-col cursor-pointer backdrop-blur-sm relative">
                    
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-violet-500 to-fuchsia-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                    <CardHeader className="pb-4">
                      <div className="flex justify-between items-start mb-4">
                        <span className={`px-3 py-1.5 rounded-full text-xs font-bold shadow-lg ${
                          dec.decision_type === 'تعديل' 
                          ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-orange-500/20' 
                          : 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-violet-500/20'
                        }`}>
                          {dec.decision_type}
                        </span>
                        <div className="bg-slate-800/50 p-2.5 rounded-xl text-slate-400 group-hover:bg-gradient-to-br group-hover:from-cyan-500 group-hover:to-blue-600 group-hover:text-white transition-all duration-300 shadow-lg">
                          <FileText size={20} />
                        </div>
                      </div>
                      <CardTitle className="text-xl font-bold leading-snug text-slate-100 line-clamp-2 h-14 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-400 transition-all">
                        {dec.title}
                      </CardTitle>
                    </CardHeader>
                    
                    <CardContent className="mt-auto pt-0 space-y-4">
                      <div className="flex items-center justify-between text-xs font-medium text-slate-500 bg-slate-950/50 p-3 rounded-xl border border-white/5">
                        <div className="flex items-center gap-2 text-slate-400">
                          <Hash className="text-violet-400" size={14} /> 
                          <span className="text-slate-200">{dec.decision_number || 'غير محدد'}</span>
                        </div>
                        <div className="w-px h-3 bg-slate-800"></div>
                        <div className="flex items-center gap-2 text-slate-400">
                          <Calendar className="text-fuchsia-400" size={14} /> 
                          <span className="text-slate-200">{dec.decision_date || '---'}</span>
                        </div>
                      </div>
                      
                      <Button 
                        variant="ghost" 
                        className="w-full border border-slate-700 text-slate-300 hover:bg-gradient-to-r hover:from-violet-600 hover:to-fuchsia-600 hover:text-white hover:border-transparent rounded-xl h-11 transition-all font-bold group-hover:shadow-[0_0_15px_rgba(192,38,211,0.4)] flex items-center justify-center gap-2"
                      >
                        عرض التفاصيل
                        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                      </Button>
                    </CardContent>
                  </Card>
                </Link>

              </div>
            ))}
            
            {decisions.length === 0 && !loading && (
               <div className="col-span-full text-center py-20 text-slate-500">
                 لا توجد قرارات تطابق بحثك
               </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
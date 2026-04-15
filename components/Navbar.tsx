'use client';
import Link from 'next/link';
import { BookOpen, UserPlus, LogOut, LogIn, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem('currentUser');
    setIsLoggedIn(!!user);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setIsLoggedIn(false);
    window.location.href = '/';
  };

  return (
    <nav className="bg-slate-950/80 backdrop-blur-xl border-b border-white/10 text-white sticky top-0 z-50 shadow-lg shadow-black/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* الشعار والروابط الرئيسية */}
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-3 text-2xl font-extrabold group">
              <div className="bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white p-2.5 rounded-xl shadow-[0_0_15px_rgba(139,92,246,0.5)] group-hover:scale-105 transition-transform duration-300">
                <BookOpen size={24} />
              </div>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                أرشيف القرارات
              </span>
            </Link>
            
            <div className="hidden md:flex gap-8 text-sm font-medium">
              <Link href="/" className="text-slate-400 hover:text-fuchsia-400 transition-colors relative group">
                المكتبة
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-fuchsia-500 transition-all group-hover:w-full"></span>
              </Link>
              <Link href="/contact" className="text-slate-400 hover:text-fuchsia-400 transition-colors relative group">
                تواصل معنا
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-fuchsia-500 transition-all group-hover:w-full"></span>
              </Link>
            </div>
          </div>
          
          {/* قسم المستخدم والأزرار */}
          <div className="flex items-center gap-4">
            {isLoggedIn ? (
              <div className="flex items-center gap-4 animate-in fade-in slide-in-from-right-4">
                <div className="hidden sm:block text-right border-l border-white/10 pl-4">
                  <p className="text-xs text-slate-500 font-medium tracking-wide">مرحباً بك</p>
                  <p className="text-sm font-bold text-slate-200">
                    {JSON.parse(localStorage.getItem('currentUser') || '{}').name}
                  </p>
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={handleLogout} 
                  className="border-red-500/30 text-red-400 hover:bg-red-500/10 hover:text-red-300 hover:border-red-500/50 h-10 rounded-xl transition-all"
                >
                  <LogOut className="w-4 h-4 ml-2" />
                  خروج
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link href="/login">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-slate-300 hover:text-white hover:bg-white/5 h-10 rounded-xl transition-all font-medium"
                  >
                    دخول
                  </Button>
                </Link>
                <Link href="/register">
                  <Button 
                    size="sm" 
                    className="bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white shadow-[0_0_15px_rgba(192,38,211,0.4)] hover:shadow-[0_0_25px_rgba(192,38,211,0.6)] h-10 rounded-xl transition-all font-bold border border-white/10"
                  >
                    <UserPlus className="w-4 h-4 ml-2" />
                    حساب جديد
                  </Button>
                </Link>
                
                {/* رابط الإدارة خفي قليلاً */}
                <Link href="/admin-login" className="text-xs text-slate-600 hover:text-slate-400 underline ml-2 transition-colors">
                  الإدارة
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
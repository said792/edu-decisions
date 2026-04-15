'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Navbar from '@/components/Navbar';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    // محاكاة إنشاء حساب (تخزين في LocalStorage)
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // التحقق هل الإيميل موجود؟
    if (users.find((u: any) => u.email === form.email)) {
      setError('البريد الإلكتروني مسجل مسبقاً');
      return;
    }

    // حفظ المستخدم الجديد
    users.push(form);
    localStorage.setItem('users', JSON.stringify(users));
    alert('تم إنشاء الحساب بنجاح! قم بتسجيل الدخول');
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-md bg-slate-800 border-slate-700 shadow-2xl">
          <CardHeader className="text-center">
            <div className="mx-auto bg-green-900/30 p-3 rounded-full w-fit mb-2">
              <UserPlus className="text-green-400" />
            </div>
            <CardTitle className="text-2xl text-white">إنشاء حساب جديد</CardTitle>
            <p className="text-slate-400 text-sm mt-2">سجل الآن لتحميل القرارات والاطلاع على التفاصيل</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="text-sm text-slate-300 mb-1 block">الاسم</label>
                <Input value={form.name} onChange={e => setForm({...form, name: e.target.value})} required className="bg-slate-900 border-slate-700 text-white focus:border-green-500" />
              </div>
              <div>
                <label className="text-sm text-slate-300 mb-1 block">البريد الإلكتروني</label>
                <Input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required className="bg-slate-900 border-slate-700 text-white focus:border-green-500" />
              </div>
              <div>
                <label className="text-sm text-slate-300 mb-1 block">كلمة المرور</label>
                <Input type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} required className="bg-slate-900 border-slate-700 text-white focus:border-green-500" />
              </div>
              {error && <p className="text-red-400 text-sm text-center">{error}</p>}
              <Button type="submit" className="w-full bg-green-600 hover:bg-green-500">إنشاء الحساب</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
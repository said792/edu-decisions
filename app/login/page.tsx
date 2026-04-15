'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Navbar from '@/components/Navbar';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find((u: any) => u.email === form.email && u.password === form.password);

    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
      router.push('/');
    } else {
      setError('البريد أو كلمة المرور غير صحيحة');
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-md bg-slate-800 border-slate-700 shadow-2xl">
          <CardHeader className="text-center">
            <div className="mx-auto bg-blue-900/30 p-3 rounded-full w-fit mb-2">
              <LogIn className="text-blue-400" />
            </div>
            <CardTitle className="text-2xl text-white">تسجيل الدخول</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="text-sm text-slate-300 mb-1 block">البريد الإلكتروني</label>
                <Input value={form.email} onChange={e => setForm({...form, email: e.target.value})} required className="bg-slate-900 border-slate-700 text-white" />
              </div>
              <div>
                <label className="text-sm text-slate-300 mb-1 block">كلمة المرور</label>
                <Input type="password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} required className="bg-slate-900 border-slate-700 text-white" />
              </div>
              {error && <p className="text-red-400 text-sm text-center">{error}</p>}
              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-500">دخول</Button>
              <p className="text-center text-slate-400 text-sm mt-2">
                ليس لديك حساب؟ <Link href="/register" className="text-green-400 hover:underline">إنشاء حساب</Link>
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
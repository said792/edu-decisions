'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // كلمة سر الإدارة الثابتة
    if (email === 'admin' && password === '123') {
      localStorage.setItem('isAdmin', 'true');
      router.push('/admin');
    } else {
      setError('بيانات الإدارة غير صحيحة');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-slate-900 border-red-900/50 shadow-2xl">
        <CardHeader className="text-center">
          <div className="mx-auto bg-red-900/30 p-3 rounded-full w-fit mb-2">
            <Shield className="text-red-400" />
          </div>
          <CardTitle className="text-2xl text-white">دخول الإدارة</CardTitle>
          <p className="text-slate-400 text-sm">منطقة محمية للمسؤولين فقط</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAdminLogin} className="space-y-4">
            <Input value={email} onChange={e => setEmail(e.target.value)} placeholder="اسم المستخدم" className="bg-slate-950 border-slate-700 text-white" />
            <Input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="كلمة المرور" className="bg-slate-950 border-slate-700 text-white" />
            {error && <p className="text-red-400 text-sm text-center">{error}</p>}
            <Button type="submit" className="w-full bg-red-600 hover:bg-red-500">دخول للوحة التحكم</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
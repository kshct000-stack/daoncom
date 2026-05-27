import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { collection, query, orderBy, onSnapshot, deleteDoc, doc } from 'firebase/firestore';
import { db, auth } from '../lib/firebase';
import { signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged, User } from 'firebase/auth';
import { Loader2, Trash2, Clock, User as UserIcon, Phone, FileText, LayoutDashboard, LogOut, ShieldCheck, Mail } from 'lucide-react';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';

enum OperationType {
  LIST = 'list',
  DELETE = 'delete',
  GET = 'get',
}

interface Inquiry {
  id: string;
  name: string;
  organization: string;
  contact: string;
  serviceType: string;
  message: string;
  createdAt: any;
}

export default function AdminDashboard() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;

    const q = query(collection(db, 'inquiries'), orderBy('createdAt', 'desc'));
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const docs: Inquiry[] = [];
      querySnapshot.forEach((doc) => {
        docs.push({ id: doc.id, ...doc.data() } as Inquiry);
      });
      setInquiries(docs);
      setLoading(false);
    }, (error) => {
      console.error("Firestore Subscribe Error:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const handleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login Error:", error);
    }
  };

  const handleLogout = () => signOut(auth);

  const handleDelete = async (id: string) => {
    if (window.confirm('이 문의 내역을 삭제하시겠습니까?')) {
      try {
        await deleteDoc(doc(db, 'inquiries', id));
      } catch (error) {
        console.error("Delete Error:", error);
      }
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="animate-spin text-navy-800" size={40} />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-10 rounded-3xl shadow-xl max-w-md w-full text-center border border-slate-100"
        >
          <div className="w-16 h-16 bg-navy-950 text-white rounded-2xl flex items-center justify-center mx-auto mb-6">
            <ShieldCheck size={32} />
          </div>
          <h2 className="text-2xl font-display font-bold text-navy-950 mb-4">관리자 로그인</h2>
          <p className="text-slate-600 mb-8">상담 문의 내역을 관리하시려면 로그인이 필요합니다.</p>
          <button
            onClick={handleLogin}
            className="w-full py-4 bg-navy-950 text-white rounded-xl font-bold hover:bg-navy-900 transition-all flex items-center justify-center gap-3"
          >
            Google 계정으로 로그인
          </button>
          <Link to="/" className="block mt-6 text-sm text-slate-400 hover:text-navy-950">
            ← 메세지 홈으로 돌아가기
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Admin Header */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-4">
              <div className="bg-navy-950 text-white p-2 rounded-lg">
                <LayoutDashboard size={20} />
              </div>
              <h1 className="text-xl font-bold text-navy-950 hidden sm:block">관리자 대시보드</h1>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="hidden md:block text-right">
                <p className="text-xs font-semibold text-navy-950">{user.displayName}</p>
                <p className="text-[10px] text-slate-400">{user.email}</p>
              </div>
              {user.photoURL && (
                <img src={user.photoURL} className="w-9 h-9 rounded-full border border-slate-200" alt="Avatar" referrerPolicy="no-referrer" />
              )}
              <button
                onClick={handleLogout}
                className="p-2 text-slate-400 hover:text-red-600 transition-colors"
                title="로그아웃"
              >
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-2xl font-display font-bold text-navy-950">접수된 문의 내역</h2>
            <p className="text-slate-500">최근 접수된 실시간 상담 문의 목록입니다.</p>
          </div>
          <div className="bg-white px-4 py-2 rounded-lg border border-slate-200 text-sm font-semibold text-navy-800">
            총 {inquiries.length}건
          </div>
        </div>

        {loading ? (
          <div className="py-20 text-center">
            <Loader2 className="animate-spin mx-auto text-slate-300" size={32} />
          </div>
        ) : inquiries.length === 0 ? (
          <div className="py-20 bg-white rounded-3xl border border-dashed border-slate-200 text-center">
            <p className="text-slate-400">아직 접수된 문의가 없습니다.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-1 gap-6">
            <AnimatePresence mode="popLayout">
              {inquiries.map((inquiry) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  key={inquiry.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div className="p-6">
                    <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-navy-950">
                          <UserIcon size={20} />
                        </div>
                        <div>
                          <h3 className="font-bold text-navy-950 text-lg">{inquiry.name}</h3>
                          <p className="text-sm text-slate-500">{inquiry.organization || '개인/기관명 미기입'}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <span className={cn(
                          "px-3 py-1 rounded-full text-xs font-bold",
                          inquiry.serviceType === 'Equipment' ? "bg-blue-50 text-blue-600" :
                          inquiry.serviceType === 'Consulting' ? "bg-soft-green/10 text-soft-green" :
                          inquiry.serviceType === 'Interior' ? "bg-soft-orange/10 text-soft-orange" :
                          "bg-slate-100 text-slate-600"
                        )}>
                          {inquiry.serviceType === 'Equipment' ? '사무/교육 기기' :
                           inquiry.serviceType === 'Consulting' ? '교육 컨설팅' :
                           inquiry.serviceType === 'Interior' ? '인테리어/공간' : '기타'}
                        </span>
                        <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                          <Clock size={14} />
                          {inquiry.createdAt?.toDate().toLocaleString('ko-KR')}
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 mb-6">
                      <div className="bg-slate-50 p-4 rounded-xl">
                        <div className="flex items-center gap-2 text-navy-800 font-bold text-sm mb-2">
                          <Phone size={14} /> 연락처
                        </div>
                        <p className="text-slate-600 font-medium">{inquiry.contact}</p>
                      </div>
                      
                      <div className="bg-slate-50 p-4 rounded-xl">
                        <div className="flex items-center gap-2 text-navy-800 font-bold text-sm mb-2">
                          <FileText size={14} /> 문의 내용
                        </div>
                        <p className="text-slate-600 text-sm whitespace-pre-wrap">{inquiry.message}</p>
                      </div>
                    </div>

                    <div className="flex justify-end pt-4 border-t border-slate-50">
                      <button
                        onClick={() => handleDelete(inquiry.id)}
                        className="flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={16} /> 삭제하기
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </main>
    </div>
  );
}

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';

enum OperationType {
  CREATE = 'create',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    contact: '',
    serviceType: 'Equipment',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleFirestoreError = (error: unknown, operationType: OperationType, path: string | null) => {
    const errInfo: FirestoreErrorInfo = {
      error: error instanceof Error ? error.message : String(error),
      operationType,
      path
    };
    console.error('Firestore Error: ', JSON.stringify(errInfo));
    throw new Error(JSON.stringify(errInfo));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    const path = 'inquiries';
    try {
      await addDoc(collection(db, path), {
        ...formData,
        createdAt: serverTimestamp(),
      });
      setStatus('success');
      setFormData({
        name: '',
        organization: '',
        contact: '',
        serviceType: 'Equipment',
        message: '',
      });
    } catch (error) {
      setStatus('error');
      try {
        handleFirestoreError(error, OperationType.WRITE, path);
      } catch (e: any) {
        const errorData = JSON.parse(e.message);
        setErrorMessage(errorData.error);
      }
    }
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-navy-950 mb-6">
              상담 및 견적 문의
            </h2>
            <p className="text-lg text-slate-600 mb-12">
              (주)다온커뮤니티는 귀하의 성공적인 비즈니스와 교육 환경 개선을 위해 
              언제나 준비되어 있습니다. 궁금하신 내용을 남겨주시면 담당자가 빠른 시일 내에 연락드리겠습니다.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-navy-950 text-white rounded-full flex items-center justify-center flex-shrink-0">
                  <Send size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-navy-950 mb-1">본사 위치</h4>
                  <p className="text-slate-600">강원특별자치도 원주시 지정면 신지정로 211, 오크타운 3층 302호</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-50 p-8 md:p-10 rounded-3xl border border-slate-100"
          >
            {status === 'success' ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-soft-green/20 text-soft-green rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="text-2xl font-bold text-navy-950 mb-3">문의가 접수되었습니다!</h3>
                <p className="text-slate-600 mb-8">내용 확인 후 신속하게 연락 드리겠습니다.</p>
                <button
                  onClick={() => setStatus('idle')}
                  className="px-6 py-2 bg-navy-950 text-white rounded-lg hover:bg-navy-800 transition-colors"
                >
                  새 문의 작성하기
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-navy-950">성함 *</label>
                    <input
                      required
                      type="text"
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-soft-green outline-none transition-all"
                      placeholder="홍길동"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-navy-950">연락처 *</label>
                    <input
                      required
                      type="text"
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-soft-green outline-none transition-all"
                      placeholder="010-0000-0000"
                      value={formData.contact}
                      onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-navy-950">기관/업체명</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-soft-green outline-none transition-all"
                    placeholder="회사 또는 학교명"
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-navy-950">서비스 항목 *</label>
                  <select
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-soft-green outline-none transition-all"
                    value={formData.serviceType}
                    onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                  >
                    <option value="Equipment">사무/교육 기기 & SW</option>
                    <option value="Consulting">교육 컨설팅</option>
                    <option value="Interior">인테리어 & 공간 디자인</option>
                    <option value="Others">기타 문의</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-navy-950">문의 내용 *</label>
                  <textarea
                    required
                    rows={4}
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-soft-green outline-none transition-all resize-none"
                    placeholder="상세 내용을 입력해 주세요."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                {status === 'error' && (
                  <div className="flex items-center gap-2 p-3 bg-red-50 text-red-600 rounded-lg text-sm border border-red-100">
                    <AlertCircle size={16} />
                    <span>{errorMessage || '문의 제출 중 오류가 발생했습니다. 다시 시도해 주세요.'}</span>
                  </div>
                )}

                <button
                  disabled={status === 'loading'}
                  type="submit"
                  className="w-full py-4 bg-navy-950 text-white rounded-xl font-bold hover:bg-navy-900 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      처리 중...
                    </>
                  ) : (
                    <>
                      문의 신청하기
                      <Send size={18} />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

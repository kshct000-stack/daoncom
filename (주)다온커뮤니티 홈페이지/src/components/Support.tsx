import { motion } from 'motion/react';
import { Download, FileQuestion, MessageSquare } from 'lucide-react';

const faqs = [
  {
    k: '견적 문의는 어떻게 하나요?',
    v: '상단의 상담문의 폼을 작성해 주시거나 대표전화로 연락 주시면 신속하게 안내해 드립니다.'
  },
  {
    k: '강원도 외 지역도 서비스가 가능한가요?',
    v: '주요 거점은 강원도 원주이나, 프로젝트 규모에 따라 서비스가 가능합니다.'
  }
];

export default function Support() {
  return (
    <section id="support" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-display font-bold text-navy-950 mb-4">고객지원</h2>
          <p className="text-slate-600">필요한 정보와 도움을 받으세요.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-xl font-bold text-navy-950 flex items-center gap-3 mb-8">
              <FileQuestion className="text-soft-green" /> 자주 묻는 질문
            </h3>
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-100 open:bg-white open:shadow-md transition-all">
                <summary className="p-6 cursor-pointer list-none flex justify-between items-center font-bold text-navy-950">
                  {faq.k}
                  <span className="group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <div className="p-6 pt-0 text-slate-600 leading-relaxed border-t border-slate-100/50">
                  {faq.v}
                </div>
              </details>
            ))}
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-bold text-navy-950 flex items-center gap-3 mb-8">
              <Download className="text-soft-green" /> 자료실
            </h3>
            <div className="bg-navy-950 rounded-2xl p-8 text-white">
              <p className="text-sm opacity-70 mb-4">회사 소개서 및 제품 카탈로그</p>
              <button className="w-full py-3 bg-white text-navy-950 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-100 transition-all">
                <Download size={18} /> 카탈로그 다운로드
              </button>
            </div>
            
            <div className="bg-soft-green/10 rounded-2xl p-8 border border-soft-green/20">
              <div className="flex items-center gap-4 mb-4 text-soft-green">
                <MessageSquare />
                <h4 className="font-bold">실시간 상담</h4>
              </div>
              <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                업무 시간 내(09:00 - 18:00) 실시간 채팅 상담이 가능합니다.
              </p>
              <button className="w-full py-3 border-2 border-soft-green text-soft-green rounded-xl font-bold hover:bg-soft-green hover:text-white transition-all">
                채팅 시작하기
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

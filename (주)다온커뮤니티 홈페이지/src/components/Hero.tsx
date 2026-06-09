import { motion } from 'motion/react';
import { ArrowRight, ChevronRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-soft-green/5 blur-3xl rounded-full translate-x-1/2 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-navy-800/5 blur-3xl rounded-full -translate-x-1/4 translate-y-1/4" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center lg:text-left grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-navy-950 leading-tight mb-8 tracking-tight">
              미래를 앞당기는 <br />
              <span className="text-navy-800">(주)다온커뮤니티의</span> <br />
              <span className="text-navy-800">통합 솔루션</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-3xl leading-relaxed break-keep">
              교육 기기 유통부터 공간 디자인, 맞춤형 컨설팅까지. <br className="hidden md:block" />
              인프라와 전문성으로 기업과 학교의 혁신적인 성장을 원스톱으로 지원합니다.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4">
              <a
                href="#contact"
                className="px-8 py-4 bg-navy-950 text-white rounded-2xl font-bold text-lg hover:bg-navy-900 transition-all flex items-center justify-center gap-2 shadow-lg shadow-navy-950/20"
              >
                상담 문의하기 <ArrowRight size={20} />
              </a>
              <a
                href="#services"
                className="px-8 py-4 border-2 border-slate-200 text-slate-700 rounded-2xl font-bold text-lg hover:border-navy-800 hover:text-navy-800 transition-all flex items-center justify-center gap-2"
              >
                대표 사업 보기 <ChevronRight size={20} />
              </a>
              <a
                href="https://blog.naver.com/daon2027"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 border-2 border-emerald-200 text-emerald-700 rounded-2xl font-bold text-lg hover:border-[#03C75A] hover:bg-emerald-50/30 transition-all flex items-center justify-center gap-2"
              >
                네이버 블로그 <ChevronRight size={20} className="text-[#03C75A]" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-soft-green to-navy-800 rounded-[3rem] opacity-10 blur-2xl" />
              <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white">
                <img
                  src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=1200"
                  alt="Premium Business Center"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 via-transparent to-transparent"></div>
              </div>
              

            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { motion } from 'motion/react';
// @ts-ignore
import logoImg from '../assets/images/daon_logo_white_3d_1779677335472.png';

interface CardTheme {
  bgClass: string;
  borderColor: string;
  title: string;
  subTitle?: string;
  dividerColor: string;
  isMain: boolean;
  bullets: string[];
  waveColors: string[];
  illustration: React.ReactNode;
}

const cardThemes: CardTheme[] = [
  {
    bgClass: 'bg-gradient-to-b from-blue-50/70 via-white to-blue-100/30',
    borderColor: 'border-blue-100/50',
    title: '(주)다온커뮤니티',
    dividerColor: 'bg-blue-400',
    isMain: true,
    bullets: [
      '신뢰와 서비스 중심의 동반 성장',
      '미래형 스마트 교육 기자재 도입',
      '창의적인 공간 인테리어 디자인 설계',
      '원스톱 비즈니스 최적화 솔루션 제공',
    ],
    waveColors: ['#60a5fa', '#3b82f6'],
    illustration: (
      <img
        src={logoImg}
        className="w-20 h-20 rounded-full object-cover shadow-sm"
        alt="(주)다온커뮤니티 로고"
        referrerPolicy="no-referrer"
      />
    ),
  },
  {
    bgClass: 'bg-gradient-to-b from-emerald-50/70 via-white to-emerald-100/30',
    borderColor: 'border-emerald-100/50',
    title: '교육기기 유통',
    dividerColor: 'bg-emerald-500',
    isMain: false,
    bullets: [
      '교육기기 · 컴퓨터 · 가전제품',
      '방송 · 영상기기 · 과학교재',
      '온라인 쇼핑몰 · 전자상거래',
      '하드웨어 · 소프트웨어 공급',
    ],
    waveColors: ['#34d399', '#10b981'],
    // Custom High-Fidelity SVG for Column 2: Connected devices
    illustration: (
      <svg viewBox="0 0 100 100" className="w-20 h-20" stroke="#10B981" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="50" cy="50" r="30" fill="#ecfdf5" stroke="none" />
        {/* Central Monitor */}
        <rect x="36" y="26" width="28" height="18" rx="2" strokeWidth="3.5" />
        <path d="M 45,44 L 45,50 M 40,50 L 60,50" strokeWidth="3" />
        {/* Left Laptop */}
        <rect x="20" y="44" width="18" height="13" rx="1.5" strokeWidth="2.5" />
        <path d="M 16,57 L 42,57" strokeWidth="2.5" />
        {/* Right Smart Phone */}
        <rect x="68" y="38" width="11" height="20" rx="2" strokeWidth="2.5" />
        <circle cx="73.5" cy="54" r="1" fill="#10B981" />
      </svg>
    ),
  },
  {
    bgClass: 'bg-gradient-to-b from-orange-50/70 via-white to-orange-100/30',
    borderColor: 'border-orange-100/50',
    title: '공간 인테리어',
    dividerColor: 'bg-orange-400',
    isMain: false,
    bullets: [
      '실내공간 디자인 설계',
      '인테리어공사 시공 · 관리',
      '학교 · 기업 · 공공기관',
      '맞춤형 공간 솔루션',
    ],
    waveColors: ['#fb923c', '#f97316'],
    // Custom High-Fidelity SVG for Column 3: Home & hugging interior connection
    illustration: (
      <svg viewBox="0 0 100 100" className="w-20 h-20">
        <circle cx="50" cy="50" r="30" fill="#fffaf0" />
        {/* House framing */}
        <path
          d="M 50,18 L 80,44 L 80,78 C 80,81 77,84 74,84 L 26,84 C 23,84 20,81 20,78 L 20,44 Z"
          stroke="#F97316"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M 68,32 L 68,22 L 74,22 L 74,37" stroke="#F97316" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        
        {/* Hanging bulb with orange glow */}
        <line x1="50" y1="18" x2="50" y2="35" stroke="#FBBF24" strokeWidth="2" />
        <circle cx="50" cy="38" r="4" fill="#FBBF24" stroke="#EA580C" strokeWidth="1.5" />

        {/* Dynamic clean interior community shapes inside (abstract hugging duo/nested green) */}
        <path
          d="M 50,70 C 50,70 41,61 41,54 C 41,49 45,45 50,45 C 55,45 59,49 59,54 C 59,61 50,70 50,70 Z"
          fill="#10B981"
        />
      </svg>
    ),
  },
  {
    bgClass: 'bg-gradient-to-b from-purple-50/70 via-white to-purple-100/30',
    borderColor: 'border-purple-100/50',
    title: '맞춤형 컨설팅',
    dividerColor: 'bg-purple-500',
    isMain: false,
    bullets: [
      '교육기획 · 운영 컨설팅',
      '교육환경 개선지원',
      '사업전략 수립지원',
      '원스톱 통합 솔루션',
    ],
    waveColors: ['#a78bfa', '#8b5cf6'],
    // Custom High-Fidelity SVG for Column 4: Chat consultation bubbles
    illustration: (
      <svg viewBox="0 0 100 100" className="w-20 h-20">
        <circle cx="50" cy="50" r="30" fill="#faf5ff" />
        {/* Secondary Blue Chat Bubble */}
        <path
          d="M 60,42 C 70,42 78,48 78,56 C 78,60 76,64 72,66 C 73,71 77,74 77,74 C 77,74 71,73 68,70 C 65,71 63,71 60,71 C 50,71 42,65 42,56 C 42,48 50,42 60,42 Z"
          fill="#3B82F6"
        />
        <circle cx="52" cy="56" r="1.5" fill="#FFFFFF" />
        <circle cx="60" cy="56" r="1.5" fill="#FFFFFF" />
        <circle cx="68" cy="56" r="1.5" fill="#FFFFFF" />

        {/* Primary Purple Chat Bubble */}
        <path
          d="M 38,22 C 50,22 60,29 60,38 C 60,47 50,54 38,54 C 34,54 31,53 28,51 C 23,55 18,56 18,56 C 18,56 20,51 19,48 C 15,45 14,41 14,38 C 14,29 24,22 38,22 Z"
          fill="#7C3AED"
        />
        <circle cx="28" cy="38" r="2.2" fill="#FFFFFF" />
        <circle cx="38" cy="38" r="2.2" fill="#FFFFFF" />
        <circle cx="48" cy="38" r="2.2" fill="#FFFFFF" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-slate-50/50 relative overflow-hidden">
      {/* Background elegant architectural grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-display font-bold text-navy-950 mb-4"
          >
            우리의 비즈니스
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: 64 }}
            viewport={{ once: true }}
            className="h-1 bg-soft-green mx-auto mb-6"
          />
          <p className="text-slate-600 max-w-2xl mx-auto italic">
            "다온커뮤니티는 고객의 비즈니스 환경을 혁신하기 위해 다각도의 전문 솔루션을 제공합니다."
          </p>
        </div>

        {/* Vertical 4-Column Layout */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cardThemes.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`relative z-10 overflow-hidden pt-12 pb-24 px-6 rounded-3xl border ${card.borderColor} ${card.bgClass} shadow-[0_12px_28px_rgba(0,0,0,0.03)] flex flex-col items-center text-center transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] min-h-[520px]`}
            >
              {/* Decorative sparkles/stars in background layer */}
              <div className="absolute top-8 right-8 text-yellow-300/40 select-none pointer-events-none text-xl animate-pulse">✦</div>
              <div className="absolute top-28 left-6 text-blue-300/30 select-none pointer-events-none text-lg">✦</div>

              {/* Central Circle with custom SVG illustration */}
              <div className="w-28 h-28 rounded-full bg-white shadow-[0_8px_24px_rgba(0,0,0,0.04)] border border-slate-100 flex items-center justify-center mb-8 relative z-10 transition-transform duration-300 hover:rotate-3">
                {card.illustration}
              </div>

              {/* Column Content */}
              {card.isMain ? (
                /* Main Column (Company Intro) */
                <div className="flex flex-col items-center flex-grow w-full">
                  <h3 className="text-2xl font-bold text-navy-950 mb-3 tracking-tight">
                    {card.title}
                  </h3>
                  {card.subTitle && (
                    <p className="text-slate-600 text-sm font-medium leading-relaxed whitespace-pre-line mb-4">
                      {card.subTitle}
                    </p>
                  )}
                  
                  {/* Styled solid color bar */}
                  <div className={`w-11 h-[2px] ${card.dividerColor} mb-5`} />

                  {/* Symmetrical checklist items for Main Card */}
                  <ul className="space-y-3.5 w-full text-slate-700/90 text-[13px] font-medium leading-relaxed mb-6">
                    {card.bullets?.map((bullet, bIdx) => (
                      <li key={bIdx} className="hover:text-navy-950 transition-colors duration-150">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                /* Business Columns */
                <div className="flex flex-col items-center flex-grow w-full">
                  <h3 className="text-xl font-bold text-navy-950 mb-5 tracking-tight">
                    {card.title}
                  </h3>

                  {/* Styled solid color bar */}
                  <div className={`w-10 h-[2px] ${card.dividerColor} mb-6`} />

                  {/* Vertical checklist items matching layout */}
                  <ul className="space-y-3.5 w-full text-slate-700/90 text-[13px] font-medium leading-relaxed mt-auto">
                    {card.bullets?.map((bullet, bIdx) => {
                      // Format dynamically splitting bullets by center dots if needed
                      return (
                        <li key={bIdx} className="hover:text-navy-950 transition-colors duration-150">
                          {bullet}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {/* Premium absolute SVG Waves pinned to bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none overflow-hidden select-none">
                <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="w-full h-full opacity-80">
                  <path d="M0,20 C30,10 70,30 100,10 L100,30 L0,30 Z" fill={card.waveColors[0]} opacity="0.2" />
                  <path d="M0,25 C45,15 55,27 100,18 L100,30 L0,30 Z" fill={card.waveColors[1]} opacity="0.15" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


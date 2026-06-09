import { motion } from 'motion/react';
import { MapPin, History, Target, Phone, Globe, ChevronRight } from 'lucide-react';

export default function AboutUs() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-navy-950 mb-6">
              (주)다온커뮤니티는 <br />
              <span className="text-soft-green">더 나은 비즈니스 환경</span>을 구축합니다.
            </h2>
            <div className="space-y-6 text-lg text-slate-600 leading-relaxed break-keep">
              <p>
                다온커뮤니티는 기업과 학교를 대상으로 사무기기 및 소프트웨어 공급부터 
                교육 컨설팅, 공간 디자인까지 필요한 모든 솔루션을 원스톱으로 제공합니다.
              </p>
              <p>
                우리는 최고 수준의 하드웨어와 혁신적인 소프트웨어를 결합하여 
                고객사가 본연의 가치 창출에 집중할 수 있는 최적의 인프라를 설계하고 구현합니다.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-8 mt-12">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-soft-green/10 text-soft-green rounded-lg flex items-center justify-center flex-shrink-0">
                  <Target size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-navy-950 mb-1">혁신 솔루션</h4>
                  <p className="text-sm text-slate-500">최첨단 기술을 활용한 업무/교육 환경의 디지털 전환</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-navy-950/10 text-navy-950 rounded-lg flex items-center justify-center flex-shrink-0">
                  <History size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-navy-950 mb-1">검증된 전문성</h4>
                  <p className="text-sm text-slate-500">대규모 공공기관 및 기업 프로젝트 성공 수행 레퍼런스</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            <img 
              src="https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?auto=format&fit=crop&q=80&w=600" 
              className="rounded-2xl h-80 object-cover w-full shadow-lg"
              alt="Cozy and warm meeting space"
              referrerPolicy="no-referrer"
            />
            <img 
              src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=600" 
              className="rounded-2xl h-80 object-cover w-full mt-12 shadow-lg"
              alt="Warm wooden workspace studio"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>

        <div className="bg-navy-950 rounded-3xl p-10 lg:p-16 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-soft-green/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
          
          <div className="relative z-10">
            <div className="max-w-3xl mb-12">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">비즈니스 지원 본부</h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                다온커뮤니티의 전문적인 서비스를 경험하실 수 있습니다. 
                본사 전담 팀이 신속하고 정확한 상담으로 고객의 성장을 약속드립니다.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                <MapPin className="text-soft-green mb-4" size={32} />
                <p className="text-xs text-slate-500 uppercase tracking-widest mb-2">Corporate HQ</p>
                <p className="text-sm font-medium leading-relaxed break-keep">
                  강원특별자치도 원주시 <br />
                  지정면 신지정로 211, <span className="whitespace-nowrap">오크타운 3층 302호</span>
                </p>
              </div>
              
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                <Phone className="text-soft-green mb-4" size={32} />
                <p className="text-xs text-slate-500 uppercase tracking-widest mb-2">Inquiry</p>
                <div className="space-y-1">
                  <p className="text-sm font-medium whitespace-nowrap">Tel: 033-735-7003</p>
                  <p className="text-sm font-medium whitespace-nowrap">Fax: 033-735-7005</p>
                </div>
                <p className="text-xs text-slate-400 mt-3">평일 09:00 - 18:00</p>
              </div>

              <a
                href="https://daoncom.co"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/5 p-6 rounded-2xl border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all flex flex-col justify-between group"
              >
                <div>
                  <Globe className="text-soft-green mb-4" size={32} />
                  <p className="text-xs text-slate-500 uppercase tracking-widest mb-2">Homepage</p>
                  <p className="text-sm font-medium">daoncom.co</p>
                </div>
                <p className="text-xs text-slate-400 mt-4 group-hover:underline flex items-center gap-1">
                  홈페이지 바로가기 <ChevronRight size={12} />
                </p>
              </a>

              <a
                href="https://blog.naver.com/daon2027"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/5 p-6 rounded-2xl border border-white/10 hover:bg-white/10 hover:border-[#03C75A]/30 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-8 h-8 rounded-lg bg-[#03C75A] text-white flex items-center justify-center font-extrabold text-sm mb-4">N</div>
                  <p className="text-xs text-slate-500 uppercase tracking-widest mb-2">Naver Blog</p>
                  <p className="text-sm font-medium">daon2027</p>
                </div>
                <p className="text-xs text-[#03C75A] font-semibold mt-4 group-hover:underline flex items-center gap-1">
                  블로그 바로가기 <ChevronRight size={12} />
                </p>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

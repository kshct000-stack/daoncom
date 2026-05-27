import { motion } from 'motion/react';

const projects = [
  {
    title: '강원 OO초등학교 방송설비 구축',
    category: '기기 공급',
    image: 'https://images.unsplash.com/photo-1589367920969-ab890c672bc4?auto=format&fit=crop&q=80&w=600'
  },
  {
    title: '원주 OO기관 메이커스페이스 인테리어',
    category: '공간 디자인',
    image: 'https://images.unsplash.com/photo-1497215842964-28a6f3b06497?auto=format&fit=crop&q=80&w=600'
  },
  {
    title: 'OO중학교 과학실 현대화 사업',
    category: '교육 컨설팅',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=600'
  }
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-navy-950 mb-4">포트폴리오</h2>
            <p className="text-slate-600">다온커뮤니티가 수행한 주요 프로젝트를 소개합니다.</p>
          </div>
          <button className="text-navy-800 font-bold hover:underline transition-all">전체 보기 →</button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="group relative rounded-2xl overflow-hidden shadow-lg"
            >
              <img 
                src={project.image} 
                className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500" 
                alt={project.title}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent p-8 flex flex-col justify-end">
                <span className="text-soft-green text-xs font-bold uppercase tracking-wider mb-2">{project.category}</span>
                <h3 className="text-white font-bold text-xl">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

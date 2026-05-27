import { Mail, Phone, MapPin } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-white/80 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12 border-b border-white/10 pb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <Logo className="w-10 h-10" />
              <h3 className="text-2xl font-display font-bold text-white">
                (주)다온<span className="text-soft-green">커뮤니티</span>
              </h3>
            </div>
            <p className="max-w-md mb-6 leading-relaxed">
              다온커뮤니티는 신뢰와 전문성을 바탕으로 지역 사회와 기업의 동반 성장을 꿈꿉니다. 
              최고의 제품과 솔루션으로 내일의 비즈니스를 준비하겠습니다.
            </p>
            <div className="flex space-x-4">
              {/* Social links could go here */}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">연락처</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <MapPin size={18} className="text-soft-green" />
                <span>강원특별자치도 원주시 지정면 신지정로 211, 오크타운 3층 302호</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-soft-green" />
                <div className="flex flex-col gap-1">
                  <span>대표전화: 033-735-7003</span>
                  <span>팩스번호: 033-735-7005</span>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-soft-green" />
                <span>daon2027@naver.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">법인 정보</h4>
            <ul className="space-y-2 text-xs leading-loose">
              <li>대표자: 김도은</li>
              <li>사업자등록번호: 503-87-04035</li>
              <li>법인등록번호: 141211-0016646</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-xs opacity-60">
          <p>© {currentYear} (주)다온커뮤니티. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">이용약관</a>
            <a href="#" className="hover:text-white transition-colors">개인정보처리방침</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

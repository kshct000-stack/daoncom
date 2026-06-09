import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: '홈', href: '/' },
    { name: '회사소개', href: '#about' },
    { name: '주요사업', href: '#services' },
    { name: '포트폴리오', href: '#portfolio' },
    { name: '고객지원', href: '#support' },
    { name: '상담문의', href: '#contact' },
  ];

  return (
    <nav className="fixed w-full bg-white/90 backdrop-blur-md z-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center gap-3">
            <Logo className="w-10 h-10" />
            <span className="text-2xl font-display font-bold text-navy-950">
              (주)다온<span className="text-soft-green">커뮤니티</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-6">
            <div className="space-x-8 flex items-center">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-slate-600 hover:text-navy-800 font-medium transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="https://blog.naver.com/daon2027"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#03C75A] hover:text-[#02b34a] font-semibold flex items-center gap-1.5 transition-colors text-sm"
                title="공식 네이버 블로그"
              >
                <span className="w-2 h-2 rounded-full bg-[#03C75A] animate-pulse"></span>
                네이버 블로그
              </a>
            </div>
            <Link 
              to="/admin" 
              className="px-4 py-2 bg-navy-950 text-white rounded-lg hover:bg-navy-800 transition-colors text-sm"
            >
              관리자
            </Link>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-navy-950 p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-slate-100"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-4 text-base font-medium text-slate-600 hover:text-navy-950 hover:bg-slate-50 rounded-md"
              >
                {link.name}
              </a>
            ))}
            <a
              href="https://blog.naver.com/daon2027"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-4 text-base font-medium text-[#03C75A] hover:bg-emerald-50/50 rounded-md flex items-center gap-2"
            >
              <span className="inline-block px-1.5 py-0.5 text-[10px] font-extrabold bg-[#03C75A] text-white rounded">BLOG</span>
              네이버 공식 블로그
            </a>
             <Link 
              to="/admin" 
              onClick={() => setIsOpen(false)}
              className="block px-3 py-4 text-base font-medium text-navy-950 bg-slate-50 rounded-md"
            >
              관리자 대시보드
            </Link>
          </div>
        </motion.div>
      )}
    </nav>
  );
}

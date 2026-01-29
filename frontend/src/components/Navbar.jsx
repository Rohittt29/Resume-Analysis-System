
import React, { useState, useEffect } from 'react';
import { Menu, X, FileText, ArrowRight } from 'lucide-react';
import LoginModal from './LoginModal';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isLoginOpen, setIsLoginOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            const yOffset = -80;
            const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: 'smooth' });
            setMobileMenuOpen(false);
        }
    };

    return (
        <>
            <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled
                ? 'bg-white/80 backdrop-blur-xl border-b border-white/20 shadow-sm py-3'
                : 'bg-transparent py-5'
                }`}>
                <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                    {/* Logo Area */}
                    <div
                        className="flex items-center gap-3 cursor-pointer group"
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    >
                        <div className="relative w-10 h-10 bg-gradient-to-tr from-primary-600 to-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary-500/30 transition-transform group-hover:scale-105 group-hover:rotate-3">
                            <FileText size={20} className="relative z-10" />
                            <div className="absolute inset-0 rounded-xl bg-white/20 blur-sm"></div>
                        </div>
                        <span className="text-xl font-bold text-slate-900 tracking-tight font-sans">
                            Resume<span className="text-primary-600">AI</span>
                        </span>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-1 bg-white/50 backdrop-blur-md px-2 py-1.5 rounded-full border border-slate-200/50">
                        {['Features', 'How it Works'].map((item) => (
                            <button
                                key={item}
                                onClick={() => scrollToSection(item.toLowerCase().replace(/\s+/g, '-'))}
                                className="px-5 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-white rounded-full transition-all"
                            >
                                {item}
                            </button>
                        ))}
                    </div>

                    {/* Desktop Actions */}
                    <div className="hidden md:flex items-center gap-4">
                        <button
                            onClick={() => setIsLoginOpen(true)}
                            className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors"
                        >
                            Log In
                        </button>
                        <button
                            onClick={() => scrollToSection('upload')}
                            className="group flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white text-sm font-medium rounded-full shadow-lg hover:shadow-xl hover:bg-black transition-all transform hover:-translate-y-0.5"
                        >
                            Get Started
                            <ArrowRight size={16} className="text-primary-400 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-2 text-slate-600 hover:bg-slate-50 rounded-lg transition-colors"
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Overlay */}
                <div className={`md:hidden absolute top-full left-0 w-full bg-white border-b border-slate-100 shadow-xl transition-all duration-300 origin-top overflow-hidden ${mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <div className="flex flex-col p-6 gap-4">
                        {['Features', 'How it Works', 'Pricing'].map((item) => (
                            <button
                                key={item}
                                onClick={() => scrollToSection(item.toLowerCase().replace(/\s+/g, '-'))}
                                className="text-left font-medium text-slate-600 py-2 border-b border-slate-50 hover:text-primary-600"
                            >
                                {item}
                            </button>
                        ))}
                        <div className="flex flex-col gap-3 mt-4">
                            <button onClick={() => setIsLoginOpen(true)} className="w-full py-3 text-center font-semibold text-slate-600 bg-slate-50 rounded-xl">Log In</button>
                            <button onClick={() => scrollToSection('upload')} className="w-full py-3 text-center font-semibold text-white bg-slate-900 rounded-xl">Get Started</button>
                        </div>
                    </div>
                </div>
            </nav>

            <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
        </>
    );
};

export default Navbar;


import React from 'react';
import { motion } from 'framer-motion';
import { Upload, CheckCircle, ArrowRight, Shield, Star, Zap } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden px-4 md:px-8 -z-10">
                <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary-400/20 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[100px]" />
            </div>

            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col gap-6"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-primary-100 rounded-full w-fit shadow-sm">
                        <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
                        <span className="text-xs font-semibold text-primary-700 uppercase tracking-widest font-mono">
                            AI-Powered Analysis 2.0
                        </span>
                    </div>

                    <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.1] tracking-tight font-sans">
                        Optimize your <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-indigo-600">
                            Career Potential
                        </span>
                    </h1>

                    <p className="text-lg text-slate-500 leading-relaxed max-w-lg font-body">
                        Stop guessing what recruiters want. Our advanced NLP engine scans your resume against millions of data points to give you actionable, human-like feedback in seconds.
                    </p>

                    <div className="flex flex-wrap items-center gap-4 pt-2">
                        <button
                            onClick={() => document.getElementById('upload')?.scrollIntoView({ behavior: 'smooth' })}
                            className="px-8 py-4 bg-slate-900 hover:bg-black text-white rounded-xl font-semibold shadow-xl shadow-primary-900/10 transition-all transform hover:-translate-y-1 flex items-center gap-2"
                        >
                            Upload Resume Free
                            <Upload size={18} />
                        </button>
                        <button className="px-8 py-4 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl font-semibold transition-colors flex items-center gap-2">
                            View Sample Report
                        </button>
                    </div>

                    <div className="flex items-center gap-6 pt-6 text-sm font-medium text-slate-400">
                        <div className="flex items-center gap-2">
                            <CheckCircle size={16} className="text-green-500" />
                            <span>ATS Friendly</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle size={16} className="text-green-500" />
                            <span>Bank-Level Security</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle size={16} className="text-green-500" />
                            <span>98% Accuracy</span>
                        </div>
                    </div>
                </motion.div>

                {/* Visual Content */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative hidden lg:block"
                >
                    <div className="relative z-10 bg-white/60 backdrop-blur-xl border border-white/50 rounded-2xl p-8 shadow-2xl shadow-primary-900/10 max-w-md mx-auto transform rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
                        {/* Mock Skills (Header removed) */}
                        <div className="space-y-4">
                            <div className="flex justify-between text-sm font-semibold text-slate-700 mb-1">
                                <span>Technical Matching</span>
                                <span>92%</span>
                            </div>
                            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: "92%" }}
                                    transition={{ duration: 1.5, delay: 0.5 }}
                                    className="bg-primary-500 h-full rounded-full"
                                ></motion.div>
                            </div>

                            <div className="flex gap-2 flex-wrap mt-4">
                                {['Python', 'React', 'FastAPI', 'Machine Learning'].map(skill => (
                                    <span key={skill} className="px-2 py-1 bg-primary-50 text-primary-700 text-xs font-medium rounded-md border border-primary-100">
                                        {skill}
                                    </span>
                                ))}
                            </div>

                            <div className="mt-6 p-4 bg-green-50 border border-green-100 rounded-xl flex gap-3">
                                <Zap className="text-green-600 shrink-0" size={20} />
                                <div>
                                    <p className="text-sm font-semibold text-green-800">Strong Candidate</p>
                                    <p className="text-xs text-green-700 mt-1">Experience aligns perfectly with Senior Dev roles.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Floating Elements */}
                    <div className="absolute top-10 -right-10 bg-white p-4 rounded-xl shadow-xl flex items-center gap-3 animate-bounce-slow">
                        <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                            <Shield size={20} />
                        </div>
                        <div>
                            <p className="text-xs text-slate-400 font-medium">Privacy First</p>
                            <p className="text-sm font-bold text-slate-800">Local Processing</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;

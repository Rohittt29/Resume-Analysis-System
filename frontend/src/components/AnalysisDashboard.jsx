
import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertTriangle, Briefcase, Award, Zap, Download } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const ScoreGauge = ({ score, label, color = "#2563eb" }) => {
    const data = [
        { name: 'Score', value: score },
        { name: 'Remaining', value: 100 - score },
    ];

    return (
        <div className="flex flex-col items-center justify-center p-8 bg-white rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="relative w-48 h-48">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={70}
                            outerRadius={90}
                            startAngle={90}
                            endAngle={-270}
                            dataKey="value"
                            stroke="none"
                            cornerRadius={10}
                            paddingAngle={5}
                        >
                            <Cell key="cell-0" fill={color} />
                            <Cell key="cell-1" fill="#f1f5f9" />
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-5xl font-bold text-slate-900 font-sans tracking-tight">{score}</span>
                    <span className="text-sm text-slate-400 font-medium uppercase tracking-wider mt-1">/ 100</span>
                </div>
            </div>
            <h3 className="mt-6 text-xl font-bold text-slate-800 text-center">{label}</h3>
        </div>
    );
};

const SkillTag = ({ skill }) => (
    <span className="px-4 py-2 bg-primary-50 text-primary-700 rounded-xl text-sm font-semibold border border-primary-100 hover:bg-primary-100 transition-colors">
        {skill}
    </span>
);

const AnalysisDashboard = ({ data }) => {
    if (!data) return null;

    const { score, skills, insights, experience_years } = data;

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const item = {
        hidden: { y: 20, opacity: 0 },
        show: { y: 0, opacity: 1 }
    };

    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="w-full max-w-7xl mx-auto py-16 px-6"
            id="dashboard"
        >
            <div className="text-center mb-16">
                <motion.div variants={item} className="inline-block p-2 bg-green-50 rounded-full text-green-700 text-sm font-bold px-4 mb-4 border border-green-100">
                    Analysis Complete
                </motion.div>
                <motion.h2 variants={item} className="text-4xl font-bold text-slate-900 mb-4 font-sans">
                    Resume Audit Report
                </motion.h2>
                <div className="h-1 w-20 bg-primary-500 mx-auto rounded-full"></div>
            </div>

            {/* Top Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                <motion.div variants={item}>
                    <ScoreGauge score={score.overall_score} label="Overall Match" color="#0284c7" />
                </motion.div>
                <motion.div variants={item}>
                    <ScoreGauge score={score.ats_score} label="ATS Compatibility" color="#0ea5e9" />
                </motion.div>
                <motion.div variants={item} className="bg-slate-900 p-8 rounded-3xl shadow-xl flex flex-col justify-center text-white relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500 rounded-full blur-[60px] opacity-20 group-hover:opacity-40 transition-opacity"></div>
                    <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm">
                                <Briefcase size={24} className="text-primary-300" />
                            </div>
                            <span className="text-primary-200 font-semibold uppercase tracking-wider text-sm">Experience Level</span>
                        </div>
                        <div className="text-6xl font-bold mb-2 font-mono tracking-tighter">{experience_years}</div>
                        <div className="text-xl text-primary-200 font-medium">Years Detected</div>
                        <div className="mt-8 pt-6 border-t border-white/10">
                            <div className="flex items-center gap-2 text-sm text-slate-300">
                                <CheckCircle2 size={16} className="text-green-400" />
                                <span>Consistent Timeline</span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Detailed Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <motion.div variants={item} className="lg:col-span-2 space-y-8">
                    {/* Skills Card */}
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="p-3 bg-primary-50 rounded-xl text-primary-600">
                                <Award size={24} />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-slate-900">Detected Skills</h3>
                                <p className="text-slate-500 text-sm">Keywords found in your document</p>
                            </div>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            {skills.length > 0 ? (
                                skills.map((skill, i) => (
                                    <SkillTag key={i} skill={skill} />
                                ))
                            ) : (
                                <span className="text-slate-400 italic">No specific technical skills detected.</span>
                            )}
                        </div>
                    </div>

                    {/* AI Insights */}
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="p-3 bg-amber-50 rounded-xl text-amber-600">
                                <Zap size={24} />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-slate-900">AI Improvements</h3>
                                <p className="text-slate-500 text-sm">Actionable steps to boost your score</p>
                            </div>
                        </div>
                        <div className="space-y-4">
                            {insights.map((insight, i) => (
                                <div key={i} className="flex items-start gap-4 p-4 bg-amber-50/50 rounded-2xl border border-amber-100/50 hover:bg-amber-50 transition-colors">
                                    <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                                    <p className="text-slate-700 font-medium leading-relaxed">{insight}</p>
                                </div>
                            ))}
                            {insights.length === 0 && (
                                <div className="flex items-center gap-3 text-green-700 bg-green-50 p-4 rounded-2xl border border-green-100">
                                    <CheckCircle2 className="w-5 h-5" />
                                    <p className="font-medium">Excellent work! Your resume looks very strong.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </motion.div>

                {/* Sidebar */}
                <motion.div variants={item} className="space-y-8">
                    <div className="bg-gradient-to-b from-slate-900 to-slate-800 p-8 rounded-3xl text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-40 h-40 bg-primary-500/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
                        <h3 className="text-xl font-bold mb-4 font-sans">Why Optimization Matters</h3>
                        <p className="text-slate-300 mb-8 leading-relaxed text-sm">
                            <strong className="text-white">75% of resumes</strong> are rejected by ATS before a human ever sees them. High scoring resumes are 2x more likely to land an interview.
                        </p>
                        <button
                            onClick={() => window.print()}
                            className="w-full py-4 bg-white text-slate-900 rounded-xl font-bold hover:bg-primary-50 transition-colors flex items-center justify-center gap-2"
                        >
                            <Download size={18} />
                            Download PDF Report
                        </button>
                    </div>

                    <div className="hidden lg:block p-6 rounded-3xl border border-dashed border-slate-200 text-center">
                        <p className="text-xs text-slate-400 font-mono mb-2">SCAN ID: #RES-{Math.floor(Math.random() * 10000)}</p>
                        <p className="text-xs text-slate-400">Processed by ResumeAI Engine v2.1</p>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default AnalysisDashboard;

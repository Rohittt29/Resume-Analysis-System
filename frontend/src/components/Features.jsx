
import React from 'react';
import { Zap, Shield, Search, BarChart3, Database, Lock } from 'lucide-react';

const Features = () => {
    const features = [
        {
            icon: <Zap className="w-6 h-6 text-white" />,
            color: "bg-amber-500",
            title: "Instant ATS Scoring",
            description: "Get immediate feedback on parsing compatibility."
        },
        {
            icon: <Search className="w-6 h-6 text-white" />,
            color: "bg-primary-500",
            title: "Keyword Analysis",
            description: "Identify missing industry-standard keywords."
        },
        {
            icon: <BarChart3 className="w-6 h-6 text-white" />,
            color: "bg-green-500",
            title: "Skill Gap Detection",
            description: "Compare against top job descriptions."
        },
        {
            icon: <Lock className="w-6 h-6 text-white" />,
            color: "bg-red-500",
            title: "Bank-Level Privacy",
            description: "256-bit encryption for your data."
        }
    ];

    return (
        <section id="features" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div className="max-w-2xl">
                        <h2 className="text-primary-600 font-semibold mb-2 uppercase tracking-wider text-sm">Why Choose Us</h2>
                        <h3 className="text-4xl font-bold text-slate-900 font-sans leading-tight">
                            Enterprise-Grade Analysis <br />
                            <span className="text-slate-400">For Everyone.</span>
                        </h3>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <div key={index} className="group p-8 rounded-3xl bg-slate-50 hover:bg-white border border-slate-100 hover:border-slate-200 hover:shadow-xl transition-all duration-300">
                            <div className={`w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center shadow-lg mb-6 group-hover:scale-110 transition-transform`}>
                                {feature.icon}
                            </div>
                            <h4 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h4>
                            <p className="text-slate-500 leading-relaxed font-body text-sm">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;

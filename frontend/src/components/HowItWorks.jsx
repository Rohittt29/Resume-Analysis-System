
import React from 'react';

const HowItWorks = () => {
    const steps = [
        {
            number: "01",
            title: "Upload Resume",
            description: "Securely upload your PDF or DOCX file. We support all major ATS-friendly formats."
        },
        {
            number: "02",
            title: "Deep Scan",
            description: "Our NLP engine extracts skills, employment history, and key metrics in milliseconds."
        },
        {
            number: "03",
            title: "Actionable Report",
            description: "Get a detailed score and step-by-step guide to improve your interview chances."
        }
    ];

    return (
        <section id="how-it-works" className="py-24 bg-slate-900 text-white relative overflow-hidden">
            {/* Ambient Background */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-600/10 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-5xl font-bold font-sans mb-6">How It Works</h2>
                    <p className="text-slate-300 text-lg max-w-2xl mx-auto">
                        We've simplified the complex process of resume optimization into three easy steps.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
                    {/* Connector Line */}
                    <div className="hidden md:block absolute top-8 left-1/6 right-1/6 h-0.5 bg-slate-700/50 z-0"></div>

                    {steps.map((step, index) => (
                        <div key={index} className="relative z-10 flex flex-col items-center text-center group">
                            <div className="w-16 h-16 bg-slate-800 border-2 border-slate-700 text-white rounded-2xl flex items-center justify-center text-2xl font-bold mb-8 shadow-lg group-hover:border-primary-500 group-hover:scale-110 transition-all duration-300">
                                {step.number}
                            </div>
                            <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                            <p className="text-slate-400 leading-relaxed max-w-xs">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;


import React from 'react';
import { Check } from 'lucide-react';

const Pricing = () => {
    return (
        <section id="pricing" className="py-24 bg-slate-50">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-slate-900 mb-4">Simple, Transparent Pricing</h2>
                    <p className="text-slate-500 text-lg">Start for free, upgrade for power.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {/* Basic Plan */}
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col hover:-translate-y-1 transition-transform">
                        <h3 className="text-xl font-bold text-slate-900 mb-2">Free</h3>
                        <div className="text-4xl font-bold text-slate-900 mb-6">$0</div>
                        <p className="text-slate-500 mb-8 text-sm">Perfect for a quick resume check.</p>

                        <div className="flex-1 space-y-4 mb-8">
                            {['1 Resume Analysis per day', 'Basic Score', 'Keyword Check'].map((f) => (
                                <div key={f} className="flex items-center gap-3 text-sm text-slate-700">
                                    <div className="p-1 bg-slate-100 rounded-full"><Check size={12} /></div>
                                    <span>{f}</span>
                                </div>
                            ))}
                        </div>
                        <button className="w-full py-3 border border-slate-200 text-slate-900 rounded-xl font-semibold hover:bg-slate-50 transition-colors">
                            Get Started
                        </button>
                    </div>

                    {/* Pro Plan */}
                    <div className="bg-slate-900 p-8 rounded-3xl shadow-xl border border-slate-900 flex flex-col transform md:-translate-y-4 relative">
                        <div className="absolute top-0 right-0 bg-primary-500 text-white text-xs font-bold px-3 py-1 rounded-bl-xl rounded-tr-2xl">POPULAR</div>
                        <h3 className="text-xl font-bold text-white mb-2">Pro</h3>
                        <div className="text-4xl font-bold text-white mb-6">$29<span className="text-lg font-normal text-slate-400">/mo</span></div>
                        <p className="text-slate-400 mb-8 text-sm">For serious job seekers.</p>

                        <div className="flex-1 space-y-4 mb-8">
                            {['Unlimited Analysis', 'Deep AI Insights', 'Cover Letter Generator', 'LinkedIn Optimization'].map((f) => (
                                <div key={f} className="flex items-center gap-3 text-sm text-white">
                                    <div className="p-1 bg-primary-600 rounded-full"><Check size={12} /></div>
                                    <span>{f}</span>
                                </div>
                            ))}
                        </div>
                        <button className="w-full py-3 bg-primary-600 text-white rounded-xl font-semibold hover:bg-primary-500 transition-colors shadow-lg shadow-primary-900/50">
                            Upgrade Now
                        </button>
                    </div>

                    {/* Team Plan */}
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col hover:-translate-y-1 transition-transform">
                        <h3 className="text-xl font-bold text-slate-900 mb-2">Team</h3>
                        <div className="text-4xl font-bold text-slate-900 mb-6">$99<span className="text-lg font-normal text-slate-400">/mo</span></div>
                        <p className="text-slate-500 mb-8 text-sm">For recruitment agencies.</p>

                        <div className="flex-1 space-y-4 mb-8">
                            {['5 User Seats', 'Bulk Upload API', 'White-label Reports', 'Dedicated Support'].map((f) => (
                                <div key={f} className="flex items-center gap-3 text-sm text-slate-700">
                                    <div className="p-1 bg-slate-100 rounded-full"><Check size={12} /></div>
                                    <span>{f}</span>
                                </div>
                            ))}
                        </div>
                        <button className="w-full py-3 border border-slate-200 text-slate-900 rounded-xl font-semibold hover:bg-slate-50 transition-colors">
                            Contact Sales
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Pricing;

import React from 'react';
import { useStore } from '../store';
import { Check, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Services = () => {
  const { services } = useStore();

  return (
    <div className="py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Expert Automation Services</h1>
          <p className="text-slate-400 text-lg">
            Stop trading time for money. We build intelligent systems that work while you sleep.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div key={service.id} className={`relative flex flex-col p-8 bg-slate-900 border rounded-2xl ${idx === 1 ? 'border-brand-500 ring-1 ring-brand-500/50 shadow-2xl shadow-brand-900/20' : 'border-slate-800'}`}>
              {idx === 1 && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-brand-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                  Most Popular
                </div>
              )}
              
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                <p className="text-slate-400 text-sm h-10">{service.description}</p>
              </div>

              <div className="mb-8">
                <span className="text-3xl font-bold text-white">{service.price}</span>
                {service.price !== 'Custom' && <span className="text-slate-500 text-sm"> / project</span>}
              </div>

              <div className="space-y-4 mb-8 flex-grow">
                {service.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-brand-500 shrink-0" />
                    <span className="text-slate-300 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <Link 
                to={`/booking?service=${service.id}`}
                className={`w-full py-3 rounded-xl font-bold text-center transition-all ${
                  idx === 1 
                    ? 'bg-brand-600 hover:bg-brand-500 text-white' 
                    : 'bg-slate-800 hover:bg-slate-700 text-white'
                }`}
              >
                Book Now
              </Link>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="mt-32 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-10 text-center">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <details className="group bg-slate-900 rounded-xl p-6 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer items-center justify-between gap-1.5 text-white font-medium">
                <h2 className="text-lg">How long does a typical implementation take?</h2>
                <span className="relative size-5 shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 size-5 opacity-100 group-open:opacity-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  <svg xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 size-5 opacity-0 group-open:opacity-100" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </span>
              </summary>
              <p className="mt-4 leading-relaxed text-slate-400">
                Simple audits take 2-3 days. Custom automations usually take 1-2 weeks. Full AI agent builds or SaaS MVPs typically range from 3-6 weeks depending on complexity.
              </p>
            </details>

            <details className="group bg-slate-900 rounded-xl p-6 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer items-center justify-between gap-1.5 text-white font-medium">
                <h2 className="text-lg">Do you offer ongoing support?</h2>
                <span className="relative size-5 shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 size-5 opacity-100 group-open:opacity-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  <svg xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 size-5 opacity-0 group-open:opacity-100" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </span>
              </summary>
              <p className="mt-4 leading-relaxed text-slate-400">
                Yes, we offer monthly retainer packages for maintenance, updates, and monitoring of your automation pipelines to ensure 99.9% uptime.
              </p>
            </details>
          </div>
        </div>
      </div>
    </div>
  );
};

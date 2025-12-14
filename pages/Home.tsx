import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Zap, Cpu, Layers, CheckCircle, Play } from 'lucide-react';
import { useStore } from '../store';

export const Home = () => {
  const { config, tools } = useStore();
  const featuredTools = tools.filter(t => t.featured).slice(0, 3);

  return (
    <div className="flex flex-col gap-20 pb-20">
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
          <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-brand-600/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-accent-600/20 rounded-full blur-[100px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/50 border border-slate-700 backdrop-blur-sm mb-8">
            <span className="flex h-2 w-2 rounded-full bg-green-500"></span>
            <span className="text-xs font-medium text-slate-300">Accepting New Clients</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-400">
              {config.heroHeadline}
            </span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg text-slate-400 mb-10 leading-relaxed">
            {config.heroSubheadline}
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link 
              to="/tools" 
              className="px-8 py-4 bg-brand-600 hover:bg-brand-500 text-white rounded-xl font-semibold text-lg transition-all shadow-lg shadow-brand-500/25 flex items-center gap-2"
            >
              {config.heroCtaPrimary} <ArrowRight className="h-5 w-5" />
            </Link>
            <Link 
              to="/booking" 
              className="px-8 py-4 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white rounded-xl font-semibold text-lg transition-all flex items-center gap-2"
            >
              {config.heroCtaSecondary}
            </Link>
          </div>

          <div className="mt-16 pt-8 border-t border-slate-800/50 flex flex-wrap justify-center gap-8 md:gap-16 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Tech Logos Mockup */}
             {['OpenAI', 'Zapier', 'Notion', 'Airtable', 'Make'].map(logo => (
               <span key={logo} className="text-xl font-bold text-slate-500">{logo}</span>
             ))}
          </div>
        </div>
      </section>

      {/* Featured Tools Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Featured Tools</h2>
            <p className="text-slate-400">Hand-picked AI agents to 10x your output.</p>
          </div>
          <Link to="/tools" className="text-brand-400 hover:text-brand-300 font-medium flex items-center gap-1">
            View Directory <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredTools.map((tool) => (
            <Link key={tool.id} to={`/tools`} className="group block bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-brand-500/50 transition-all hover:shadow-2xl hover:shadow-brand-900/20">
              <div className="aspect-video w-full overflow-hidden relative">
                <img src={tool.imageUrl} alt={tool.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-2 right-2 bg-slate-950/80 backdrop-blur text-xs font-bold px-2 py-1 rounded text-white border border-slate-800">
                  {tool.pricing}
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-white group-hover:text-brand-400 transition-colors">{tool.name}</h3>
                  <span className="text-xs px-2 py-1 rounded-full bg-slate-800 text-slate-300">{tool.category}</span>
                </div>
                <p className="text-slate-400 text-sm mb-4 line-clamp-2">{tool.description}</p>
                <div className="flex flex-wrap gap-2">
                  {tool.tags.slice(0, 2).map(tag => (
                    <span key={tag} className="text-[10px] uppercase tracking-wider font-semibold text-slate-500 bg-slate-950 px-2 py-1 rounded border border-slate-800">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-slate-900 border-y border-slate-800 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">How We Can Help You Scale</h2>
            <p className="text-slate-400 text-lg">
              We don't just list tools; we build the systems that power your business.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-950 p-8 rounded-2xl border border-slate-800 hover:border-brand-500/30 transition-all">
              <div className="bg-brand-500/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <Bot className="h-6 w-6 text-brand-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Custom AI Agents</h3>
              <p className="text-slate-400 mb-6">Train custom GPTs and LLM agents on your proprietary data to handle support, sales, and operations.</p>
              <ul className="space-y-2 mb-8">
                <li className="flex items-center gap-2 text-sm text-slate-300"><CheckCircle className="h-4 w-4 text-brand-500"/> Data Cleaning & Vector RAG</li>
                <li className="flex items-center gap-2 text-sm text-slate-300"><CheckCircle className="h-4 w-4 text-brand-500"/> Multi-Agent Systems</li>
                <li className="flex items-center gap-2 text-sm text-slate-300"><CheckCircle className="h-4 w-4 text-brand-500"/> Chat Interface Design</li>
              </ul>
            </div>

            <div className="bg-slate-950 p-8 rounded-2xl border border-slate-800 hover:border-brand-500/30 transition-all">
              <div className="bg-accent-500/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <Zap className="h-6 w-6 text-accent-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Workflow Automation</h3>
              <p className="text-slate-400 mb-6">Connect your favorite apps using Zapier, Make, and n8n to eliminate repetitive manual tasks forever.</p>
              <ul className="space-y-2 mb-8">
                <li className="flex items-center gap-2 text-sm text-slate-300"><CheckCircle className="h-4 w-4 text-accent-500"/> CRM Sync & Updates</li>
                <li className="flex items-center gap-2 text-sm text-slate-300"><CheckCircle className="h-4 w-4 text-accent-500"/> Automated Reporting</li>
                <li className="flex items-center gap-2 text-sm text-slate-300"><CheckCircle className="h-4 w-4 text-accent-500"/> Lead Enrichment</li>
              </ul>
            </div>

            <div className="bg-slate-950 p-8 rounded-2xl border border-slate-800 hover:border-brand-500/30 transition-all">
              <div className="bg-green-500/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <Layers className="h-6 w-6 text-green-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">No-Code MVP Build</h3>
              <p className="text-slate-400 mb-6">Turn your SaaS idea into a working product in weeks using Bubble, FlutterFlow, or Softr.</p>
              <ul className="space-y-2 mb-8">
                <li className="flex items-center gap-2 text-sm text-slate-300"><CheckCircle className="h-4 w-4 text-green-500"/> Rapid Prototyping</li>
                <li className="flex items-center gap-2 text-sm text-slate-300"><CheckCircle className="h-4 w-4 text-green-500"/> Database Architecture</li>
                <li className="flex items-center gap-2 text-sm text-slate-300"><CheckCircle className="h-4 w-4 text-green-500"/> Payment Integration</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-12 text-center">
            <Link to="/services" className="inline-flex items-center gap-2 text-white font-semibold hover:text-brand-400 transition-colors">
              Compare Packages <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-brand-600 px-8 py-16 md:px-16 md:py-20 text-center">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to Automate Your Success?</h2>
            <p className="text-blue-100 max-w-2xl mx-auto mb-10 text-lg">
              Book a free 15-minute discovery call. We'll analyze your current workflow and propose high-impact automation strategies.
            </p>
            <Link to="/booking" className="inline-block bg-white text-brand-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-100 transition-colors">
              Schedule Consultation
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

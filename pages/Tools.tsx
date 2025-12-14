import React, { useState } from 'react';
import { useStore } from '../store';
import { Search, Filter } from 'lucide-react';
import { CATEGORIES } from '../constants';

export const Tools = () => {
  const { tools } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredTools = tools.filter(tool => {
    const matchesSearch = tool.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          tool.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || tool.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">AI & No-Code Directory</h1>
        <p className="text-slate-400">Curated tools to power your next big idea.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 mb-12">
        {/* Search */}
        <div className="relative flex-grow">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-slate-500" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
            placeholder="Search tools, tags, or descriptions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Filter Categories */}
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors border ${
                selectedCategory === cat
                  ? 'bg-brand-600 text-white border-brand-500'
                  : 'bg-slate-900 text-slate-400 border-slate-700 hover:border-slate-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTools.length > 0 ? (
          filteredTools.map((tool) => (
            <div key={tool.id} className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-slate-600 transition-all flex flex-col">
              <div className="h-48 overflow-hidden bg-slate-800 relative">
                 <img src={tool.imageUrl} alt={tool.name} className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity" />
                  {tool.featured && (
                    <span className="absolute top-2 left-2 bg-yellow-500/20 text-yellow-500 border border-yellow-500/50 px-2 py-1 text-xs font-bold rounded">Featured</span>
                  )}
              </div>
              <div className="p-6 flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-white">{tool.name}</h3>
                  <span className={`text-xs px-2 py-1 rounded font-medium ${
                    tool.pricing === 'Free' ? 'bg-green-500/20 text-green-400' : 
                    tool.pricing === 'Paid' ? 'bg-brand-500/20 text-brand-400' : 'bg-orange-500/20 text-orange-400'
                  }`}>
                    {tool.pricing}
                  </span>
                </div>
                <p className="text-slate-400 text-sm mb-4">{tool.description}</p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {tool.tags.map(tag => (
                    <span key={tag} className="text-xs text-slate-500 bg-slate-950 px-2 py-1 rounded">#{tag}</span>
                  ))}
                </div>
              </div>
              <div className="px-6 py-4 bg-slate-950 border-t border-slate-800">
                <a href={tool.websiteUrl} target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-slate-800 hover:bg-brand-600 text-white py-2 rounded-lg font-medium transition-colors text-sm">
                  Visit Website
                </a>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-20">
            <p className="text-slate-500 text-lg">No tools found matching your criteria.</p>
            <button 
              onClick={() => {setSearchTerm(''); setSelectedCategory('All');}}
              className="mt-4 text-brand-400 hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

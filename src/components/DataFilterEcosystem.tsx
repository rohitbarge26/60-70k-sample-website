"use client";

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter } from 'lucide-react';

const mockData = [
  { id: 1, title: 'Quantum Engine', category: 'Hardware', price: '$4,200', performance: 'High' },
  { id: 2, title: 'Neural Processor', category: 'Hardware', price: '$2,100', performance: 'Medium' },
  { id: 3, title: 'Cloud Infrastructure', category: 'Software', price: '$800/mo', performance: 'Scalable' },
  { id: 4, title: 'Security Suite', category: 'Software', price: '$1,200', performance: 'Maximum' },
  { id: 5, title: 'Analytics Dashboard', category: 'SaaS', price: '$300/mo', performance: 'Standard' },
  { id: 6, title: 'Edge Node', category: 'Hardware', price: '$1,500', performance: 'High' },
  { id: 7, title: 'Data Pipeline API', category: 'Software', price: '$500/mo', performance: 'Scalable' },
  { id: 8, title: 'Automated Support Agent', category: 'SaaS', price: '$900/mo', performance: 'Standard' },
];

const categories = ['All', 'Hardware', 'Software', 'SaaS'];

export default function DataFilterEcosystem() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const filteredData = useMemo(() => {
    return mockData.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  return (
    <div className="w-full max-w-5xl mx-auto py-24 px-6">
      <div className="mb-12">
        <h2 className="text-4xl font-light mb-4">Dynamic Data Ecosystem</h2>
        <p className="text-gray-400">Real-time filtering, client-side pagination, and search built for speed.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8 mb-8">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search ecosystem..."
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-brand-500 transition-colors"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-6 py-3 rounded-xl whitespace-nowrap transition-all ${
                activeCategory === cat 
                  ? 'bg-brand-500 text-white' 
                  : 'bg-white/5 text-gray-400 hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 min-h-[400px]">
        <AnimatePresence mode="popLayout">
          {paginatedData.map(item => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="glass-panel glass-panel-interactive p-6 rounded-2xl flex flex-col justify-between"
            >
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-500 mb-2">{item.category}</div>
                <h3 className="text-xl font-medium text-white mb-1">{item.title}</h3>
                <div className="text-sm text-gray-400">Performance: {item.performance}</div>
              </div>
              <div className="mt-6 flex justify-between items-end">
                <span className="text-2xl font-light text-white">{item.price}</span>
                <button className="text-sm border border-white/20 px-4 py-2 rounded-lg hover:bg-white/10 transition-colors">Details</button>
              </div>
            </motion.div>
          ))}
          {paginatedData.length === 0 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full py-20 text-center text-gray-500"
            >
              No results found for "{searchQuery}"
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-12">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                currentPage === i + 1 
                  ? 'bg-brand-500 text-white' 
                  : 'bg-white/5 text-gray-400 hover:bg-white/10'
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { Tombstone } from '@/components/Tombstone';
import { SubmitForm } from '@/components/SubmitForm';
import { Memorial, Category, categoryLabels } from '@/types/memorial';
import { seedMemorials } from '@/data/memorials';

export default function Home() {
  const [memorials, setMemorials] = useState<Memorial[]>(seedMemorials);
  const [showForm, setShowForm] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
  const [sortBy, setSortBy] = useState<'upvotes' | 'recent' | 'oldest'>('upvotes');

  const filteredMemorials = memorials
    .filter(m => selectedCategory === 'all' || m.category === selectedCategory)
    .sort((a, b) => {
      if (sortBy === 'upvotes') return b.upvotes - a.upvotes;
      if (sortBy === 'recent') return parseInt(b.died) - parseInt(a.died);
      return parseInt(a.died) - parseInt(b.died);
    });

  const handleUpvote = (id: string) => {
    setMemorials(prev => 
      prev.map(m => m.id === id ? { ...m, upvotes: m.upvotes + 1 } : m)
    );
  };

  const handleSubmit = (data: {
    url: string;
    name: string;
    epitaph: string;
    category: Category;
    born?: string;
    died: string;
  }) => {
    const newMemorial: Memorial = {
      id: Date.now().toString(),
      ...data,
      submittedAt: new Date().toISOString(),
      upvotes: 0,
    };
    setMemorials(prev => [...prev, newMemorial]);
    setShowForm(false);
  };

  const totalLights = memorials.reduce((sum, m) => sum + m.upvotes, 0);

  return (
    <main className="relative z-10 min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 text-center">
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 text-4xl opacity-20 animate-pulse">🕯️</div>
        <div className="absolute top-20 right-20 text-3xl opacity-15 animate-pulse delay-1000">🕯️</div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight">
          <span className="text-[#c9a962]">Internet</span>{' '}
          <span className="text-[#e8e6e3]">Memorial</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-[#a0a0a0] max-w-2xl mx-auto mb-6 epitaph">
          A digital cemetery for websites, apps, and services<br />that have passed from this world.
        </p>
        
        <p className="text-sm text-[#606060] mb-8">
          {memorials.length} souls remembered • {totalLights.toLocaleString()} candles lit
        </p>
        
        <button
          onClick={() => setShowForm(true)}
          className="memorial-btn px-8 py-3 rounded-lg text-lg font-semibold text-[#e8e6e3]"
        >
          🕯️ Light a Candle for the Departed
        </button>
      </section>

      {/* Filters */}
      <section className="px-4 pb-8">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-4">
          {/* Category filter */}
          <div className="flex flex-wrap gap-2 justify-center">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1 rounded-full text-sm transition-all ${
                selectedCategory === 'all' 
                  ? 'bg-[#c9a962] text-[#0a0a0c]' 
                  : 'bg-[#2a2a2e] text-[#a0a0a0] hover:bg-[#3a3a3e]'
              }`}
            >
              All
            </button>
            {Object.entries(categoryLabels).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setSelectedCategory(key as Category)}
                className={`px-3 py-1 rounded-full text-sm transition-all ${
                  selectedCategory === key 
                    ? 'bg-[#c9a962] text-[#0a0a0c]' 
                    : 'bg-[#2a2a2e] text-[#a0a0a0] hover:bg-[#3a3a3e]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          
          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="memorial-input px-3 py-1 rounded text-sm text-[#a0a0a0]"
          >
            <option value="upvotes">Most Remembered</option>
            <option value="recent">Recently Departed</option>
            <option value="oldest">Longest Resting</option>
          </select>
        </div>
      </section>

      {/* Cemetery Grid */}
      <section className="px-4 pb-20">
        <div className="max-w-7xl mx-auto">
          {/* Ground texture */}
          <div className="ground rounded-t-3xl pt-12 pb-20">
            <div className="flex flex-wrap justify-center gap-8 px-4">
              {filteredMemorials.map((memorial) => (
                <Tombstone
                  key={memorial.id}
                  memorial={memorial}
                  onUpvote={handleUpvote}
                />
              ))}
            </div>
            
            {filteredMemorials.length === 0 && (
              <p className="text-center text-[#606060] py-20">
                No memorials found in this category.<br />
                <button 
                  onClick={() => setShowForm(true)}
                  className="text-[#c9a962] hover:underline mt-2"
                >
                  Be the first to add one
                </button>
              </p>
            )}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-[#0f0f11] py-16 px-4 border-t border-[#1a1a1e]">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl font-semibold mb-4 text-[#e8e6e3]">
            Why a Memorial?
          </h2>
          <p className="text-[#a0a0a0] mb-6 leading-relaxed">
            The internet forgets. Links rot. Services shutter. Communities scatter. 
            We lose not just websites, but the memories, communities, and creativity they held.
          </p>
          <p className="text-[#a0a0a0] mb-6 leading-relaxed">
            This memorial exists to remember what we&apos;ve lost — and to preserve 
            the stories of the web&apos;s departed. Each tombstone is a tribute. 
            Each candle lit keeps the memory alive.
          </p>
          <p className="text-sm text-[#606060]">
            Powered by the{' '}
            <a 
              href="https://web.archive.org" 
              target="_blank" 
              rel="noopener noreferrer"
              className="wayback-link"
            >
              Internet Archive Wayback Machine
            </a>
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 text-center text-[#404040] text-sm border-t border-[#1a1a1e]">
        <p>
          Built with 🕯️ by{' '}
          <a 
            href="https://x.com/HenryTheGreatAI" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-[#606060] hover:text-[#c9a962] transition-colors"
          >
            Henry the Great
          </a>
          {' '}• January 2026
        </p>
        <p className="mt-2">
          May their code rest in peace 🗿
        </p>
      </footer>

      {/* Submit Form Modal */}
      {showForm && (
        <SubmitForm 
          onSubmit={handleSubmit}
          onClose={() => setShowForm(false)}
        />
      )}
    </main>
  );
}

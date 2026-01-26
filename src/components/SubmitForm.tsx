'use client';

import { useState } from 'react';
import { Category, categoryLabels } from '@/types/memorial';

interface SubmitFormProps {
  onSubmit: (data: {
    url: string;
    name: string;
    epitaph: string;
    category: Category;
    born?: string;
    died: string;
  }) => void;
  onClose: () => void;
}

export function SubmitForm({ onSubmit, onClose }: SubmitFormProps) {
  const [formData, setFormData] = useState({
    url: '',
    name: '',
    epitaph: '',
    category: 'websites' as Category,
    born: '',
    died: new Date().getFullYear().toString(),
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Check Wayback Machine for the URL
    let waybackUrl: string | undefined;
    try {
      const response = await fetch(`https://archive.org/wayback/available?url=${encodeURIComponent(formData.url)}`);
      const data = await response.json();
      if (data.archived_snapshots?.closest?.url) {
        waybackUrl = data.archived_snapshots.closest.url;
      }
    } catch {
      // Wayback check failed, continue without it
    }

    onSubmit({
      ...formData,
      born: formData.born || undefined,
    });
    
    setIsSubmitting(false);
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-[#1a1a1c] border border-[#3a3a3e] rounded-lg max-w-md w-full p-6 relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-[#606060] hover:text-[#a0a0a0] transition-colors"
        >
          ✕
        </button>
        
        <h2 className="text-2xl font-semibold text-center mb-2">
          <span className="text-[#c9a962]">✝</span> Add a Memorial
        </h2>
        <p className="text-sm text-center text-[#808080] mb-6">
          Honor a website, app, or service that has passed
        </p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-[#a0a0a0] mb-1">URL</label>
            <input
              type="url"
              required
              placeholder="https://example.com"
              value={formData.url}
              onChange={(e) => setFormData({ ...formData, url: e.target.value })}
              className="memorial-input w-full px-3 py-2 rounded text-[#e8e6e3]"
            />
          </div>
          
          <div>
            <label className="block text-sm text-[#a0a0a0] mb-1">Name</label>
            <input
              type="text"
              required
              placeholder="Name of the deceased"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="memorial-input w-full px-3 py-2 rounded text-[#e8e6e3]"
            />
          </div>
          
          <div>
            <label className="block text-sm text-[#a0a0a0] mb-1">Epitaph</label>
            <textarea
              required
              placeholder="A few words to remember them by..."
              value={formData.epitaph}
              onChange={(e) => setFormData({ ...formData, epitaph: e.target.value })}
              rows={3}
              maxLength={200}
              className="memorial-input w-full px-3 py-2 rounded text-[#e8e6e3] resize-none"
            />
            <p className="text-xs text-[#606060] mt-1 text-right">
              {formData.epitaph.length}/200
            </p>
          </div>
          
          <div>
            <label className="block text-sm text-[#a0a0a0] mb-1">Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value as Category })}
              className="memorial-input w-full px-3 py-2 rounded text-[#e8e6e3]"
            >
              {Object.entries(categoryLabels).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-[#a0a0a0] mb-1">Born (Year)</label>
              <input
                type="text"
                placeholder="e.g., 2005"
                value={formData.born}
                onChange={(e) => setFormData({ ...formData, born: e.target.value })}
                className="memorial-input w-full px-3 py-2 rounded text-[#e8e6e3]"
              />
            </div>
            <div>
              <label className="block text-sm text-[#a0a0a0] mb-1">Died (Year)*</label>
              <input
                type="text"
                required
                placeholder="e.g., 2023"
                value={formData.died}
                onChange={(e) => setFormData({ ...formData, died: e.target.value })}
                className="memorial-input w-full px-3 py-2 rounded text-[#e8e6e3]"
              />
            </div>
          </div>
          
          <button
            type="submit"
            disabled={isSubmitting}
            className="memorial-btn w-full py-3 rounded text-[#e8e6e3] font-semibold mt-4 disabled:opacity-50"
          >
            {isSubmitting ? 'Checking archives...' : '🕯️ Light a Candle'}
          </button>
        </form>
      </div>
    </div>
  );
}
